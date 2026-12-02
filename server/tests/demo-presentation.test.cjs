const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../../client/js/demo-presentation.js'), 'utf8');

function harness() {
  const db = { plans: [], students: [], workouts: [], payments: [] }, calls = [];
  const auth = { user: { id: 1, role: 'admin' }, generation: 2, sessionEpoch: 'fixture',
    getSessionEpoch: () => 'fixture', getLogoutIntent: () => null };
  let breakAfterStudent = false, expireAfterPlan = false;
  const context = vm.createContext({ Auth: auth, crypto: require('node:crypto').webcrypto, API: {
    async get(route) {
      calls.push(['get', route]);
      if (route === '/planos') return { data: db.plans };
      if (route === '/alunos') return { data: db.students };
      if (route.startsWith('/treinos?')) return { data: db.workouts };
      throw new Error('unexpected route');
    },
    async post(route, body) {
      calls.push(['post', route, body]);
      if (route === '/planos') {
        const plan = { id: 7 + db.plans.length, active: true, ...body }; db.plans.push(plan);
        if (expireAfterPlan) auth.generation++;
        return { data: plan };
      }
      if (route === '/alunos') {
        const student = { id: 9 + db.students.length, ...body, user: { email: body.email } }; db.students.push(student);
        if (breakAfterStudent) { breakAfterStudent = false; throw new Error('network lost after commit'); }
        return { data: { student } };
      }
      if (route === '/treinos') {
        const workout = { id: 11 + db.workouts.length, instructorId: 1, active: true, ...body }; db.workouts.push(workout); return { data: workout };
      }
      if (route === '/pagamentos') {
        let payment = db.payments.find(item => item.idempotencyKey === body.idempotencyKey);
        if (!payment) { payment = { id: 13 + db.payments.length, ...body }; db.payments.push(payment); }
        else assert.equal(JSON.stringify(body), JSON.stringify(calls.find(item => item[1] === '/pagamentos' && item[2].idempotencyKey === body.idempotencyKey)[2]));
        return { data: payment };
      }
      throw new Error('unexpected route');
    },
  } });
  vm.runInContext(source + '\nglobalThis.demo = DemoPresentation;', context);
  return { demo: context.demo, auth, db, calls, breakStudent() { breakAfterStudent = true; }, expirePlan() { expireAfterPlan = true; } };
}

test('scenario creates linked records through normal APIs and reuses them on repeat', async () => {
  const h = harness(), actor = h.demo.actor();
  const first = await h.demo.execute(actor), second = await h.demo.execute(actor);
  assert.equal(JSON.stringify(first), JSON.stringify(second));
  assert.deepEqual(Object.values(h.db).map(items => items.length), [1, 1, 1, 1]);
  const payment = h.db.payments[0];
  assert.equal(payment.paymentMethod, 'simulado'); assert.equal(payment.amount, '99.90');
  assert.equal(payment.studentId, 9); assert.equal(payment.planId, 7); assert.equal(payment.expectedActorId, 1);
  assert.match(payment.notes, /não representa cobrança/);
  assert.equal(h.calls.some(item => /mercado|checkout|webhook/.test(item[1])), false);
  assert.equal(h.db.students[0].password.length >= 8, true);
});

test('lost student response resumes by email without creating a second account', async () => {
  const h = harness(), actor = h.demo.actor(); h.breakStudent();
  await assert.rejects(h.demo.execute(actor), /network lost/);
  await h.demo.execute(actor);
  assert.equal(h.db.students.length, 1); assert.equal(h.db.payments.length, 1);
});

test('session changes stop subsequent writes after first response', async () => {
  const h = harness(); h.expirePlan();
  await assert.rejects(h.demo.execute(h.demo.actor()), /sessão mudou/);
  assert.equal(h.db.plans.length, 1); assert.equal(h.db.students.length, 0);
});

test('instructor and student cannot initiate scenario', () => {
  for (const role of ['student', 'instructor']) {
    const h = harness(); h.auth.user.role = role;
    assert.throws(() => h.demo.actor(), /administrador/); assert.equal(h.calls.length, 0);
  }
});

test('changed demo plan blocks records and payment instead of overwriting it', async () => {
  const h = harness(), actor = h.demo.actor(); await h.demo.execute(actor);
  h.db.plans[0].price = 120;
  await assert.rejects(h.demo.execute(actor), /plano demonstrativo foi alterado/);
  assert.equal(h.db.payments.length, 1);
});

test('changed workout ownership prevents manual receipt', async () => {
  const h = harness(), actor = h.demo.actor(); await h.demo.execute(actor);
  h.db.workouts[0].instructorId = 99; h.db.payments.length = 0;
  await assert.rejects(h.demo.execute(actor), /ficha demonstrativa foi alterada/);
  assert.equal(h.db.payments.length, 0);
});

test('UI states persistent writes and manual simulation; uses browser and cookie locks', () => {
  assert.match(source, /grava registros demonstrativos no banco/);
  assert.match(source, /navigator\.locks\.request/); assert.match(source, /Auth\.withCookieLock/);
  assert.match(source, /status\.isConnected/);
});

test('rehearsal namespace stays separate so first presentation click still changes dashboard', async () => {
  const h = harness(), actor = h.demo.actor();
  const rehearsal = await h.demo.execute(actor, () => {}, 'ensaio');
  assert.equal(h.db.students[0].user.email, 'ensaio.1@fitflow.test');
  await h.demo.execute(actor, () => {}, 'ensaio');
  assert.equal(h.db.payments.length, 1);
  const presentation = await h.demo.execute(actor);
  assert.notEqual(rehearsal.studentId, presentation.studentId);
  assert.notEqual(rehearsal.paymentId, presentation.paymentId);
  assert.equal(h.db.students[1].user.email, 'apresentacao.1@fitflow.test');
  assert.equal(h.db.payments.length, 2);
});

test('unknown namespace fails before any API request', async () => {
  const h = harness();
  await assert.rejects(h.demo.execute(h.demo.actor(), () => {}, 'arbitrario'), /Cenário demonstrativo inválido/);
  assert.equal(h.calls.length, 0);
});
