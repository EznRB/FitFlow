/* Scenario uses the same authenticated APIs as the forms. No provider charge. */
const DemoPresentation = {
  notes: 'DEMONSTRAÇÃO ACADÊMICA — recebimento manual fictício; não representa cobrança ou liquidação no Mercado Pago.',
  actor() {
    if (Auth.user?.role !== 'admin' || !Number.isSafeInteger(Auth.user.id)) throw new Error('Entre como administrador para executar o exemplo.');
    return { id: Auth.user.id, generation: Auth.generation, epoch: Auth.sessionEpoch };
  },
  assertActor(actor) {
    if (Auth.user?.role !== 'admin' || Auth.user.id !== actor.id || Auth.generation !== actor.generation ||
        Auth.sessionEpoch !== actor.epoch || Auth.getSessionEpoch() !== actor.epoch || Auth.getLogoutIntent()) {
      throw new Error('A sessão mudou. Entre novamente antes de continuar.');
    }
  },
  list(response) {
    if (!Array.isArray(response?.data)) throw new Error('A consulta não confirmou os registros. Nenhum próximo passo foi enviado.');
    return response.data;
  },
  unique(items, predicate) {
    const matches = items.filter(predicate);
    if (matches.length > 1) throw new Error('Há mais de um registro demonstrativo correspondente. Revise os registros antes de continuar.');
    return matches[0];
  },
  async execute(actor, report = () => {}, scenario = 'apresentacao') {
    if (!['apresentacao', 'ensaio'].includes(scenario)) throw new Error('Cenário demonstrativo inválido.');
    const call = async (method, path, body) => {
      this.assertActor(actor);
      const result = await API[method](path, body);
      this.assertActor(actor);
      return result;
    };
    const rehearsal = scenario === 'ensaio';
    const planName = `${rehearsal ? 'Plano Ensaio' : 'Plano Apresentação'} · ADM ${actor.id}`;
    const email = `${scenario}.${actor.id}@fitflow.test`;
    const workoutName = rehearsal ? 'Ficha didática · Ensaio' : 'Ficha didática · Apresentação';
    let plan = this.unique(this.list(await call('get', '/planos')), item => item.name === planName);
    if (!plan) plan = (await call('post', '/planos', { name: planName, price: '99.90', durationDays: 30,
      description: 'Plano fictício reservado à apresentação acadêmica.' })).data;
    if (!plan?.active || Number(plan.price) !== 99.9 || plan.durationDays !== 30 ||
        plan.description !== 'Plano fictício reservado à apresentação acadêmica.') throw new Error('O plano demonstrativo foi alterado. Revise-o em Planos antes de continuar.');
    report('1/4 Plano demonstrativo confirmado: R$ 99,90 / 30 dias.');
    let student = this.unique(this.list(await call('get', '/alunos')), item => item.user?.email === email);
    if (!student) {
      const created = (await call('post', '/alunos', { name: 'Alex · Demonstração', email,
        password: crypto.randomUUID(), planId: plan.id, notes: 'Cadastro fictício da apresentação acadêmica.' })).data;
      student = created?.student;
    }
    if (!Number.isSafeInteger(student?.id) || student.planId !== plan.id ||
        student.notes !== 'Cadastro fictício da apresentação acadêmica.') throw new Error('A matrícula demonstrativa foi alterada. Revise o plano do aluno antes de continuar.');
    report('2/4 Aluno fictício confirmado: Alex · Demonstração.');
    let workout = this.unique(this.list(await call('get', `/treinos?studentId=${student.id}`)), item => item.name === workoutName);
    if (!workout) workout = (await call('post', '/treinos', {
      studentId: student.id, name: workoutName, description: 'Exemplo de cadastro de ficha; requer individualização e revisão do instrutor.',
      notes: 'Demonstração de campos, não prescrição individual.',
      exercises: ['Agachamento com peso corporal', 'Flexão de braços adaptada', 'Remada com halter'].map(name => ({
        name, sets: 3, reps: '8-12', restSeconds: 90, suggestedLoad: null, notes: 'Carga e execução a revisar pelo instrutor.',
      })),
    })).data;
    if (!Number.isSafeInteger(workout?.id) || workout.active !== true || workout.studentId !== student.id || workout.instructorId !== actor.id ||
        workout.notes !== 'Demonstração de campos, não prescrição individual.' || workout.exercises?.length !== 3 ||
        !workout.exercises.every((exercise, index) => exercise.name === ['Agachamento com peso corporal', 'Flexão de braços adaptada', 'Remada com halter'][index] &&
          exercise.sets === 3 && exercise.reps === '8-12' && exercise.restSeconds === 90)) throw new Error('A ficha demonstrativa foi alterada. Confira Treinos antes de continuar.');
    report('3/4 Ficha didática confirmada: 3 exercícios.');
    const payment = (await call('post', '/pagamentos', { studentId: student.id, planId: plan.id, amount: '99.90',
      paymentMethod: 'simulado', notes: this.notes, expectedActorId: actor.id,
      idempotencyKey: `${rehearsal ? 'f17f10a1' : 'f17f10a0'}-2026-4000-8000-${actor.id.toString(16).padStart(12, '0')}` })).data;
    if (!Number.isSafeInteger(payment?.id)) throw new Error('O recebimento não foi confirmado. Confira Pagamentos antes de repetir.');
    report(`4/4 Recebimento manual fictício confirmado: R$ 99,90.\nConcluído — aluno #${student.id}, ficha #${workout.id}, recebimento #${payment.id}.\nAbra o dashboard para consultar os indicadores atualizados.`);
    return { planId: plan.id, studentId: student.id, workoutId: workout.id, paymentId: payment.id };
  },
  render(container) {
    const actor = this.actor();
    container.innerHTML = `<section class="demo-presentation">
      <header><span class="demo-eyebrow">Apresentação acadêmica · administrador</span>
      <h2>Explique o formulário. Depois, veja o fluxo acontecer.</h2>
      <p>Mostre os campos reais nas telas abaixo e cancele o formulário. Ao voltar, execute um único exemplo integrado com dados fictícios.</p>
      <p class="demo-notice">Este botão grava registros demonstrativos no banco e altera os indicadores. O recebimento é <strong>manual e simulado</strong>: não abre checkout, não cobra cartão/Pix e não comprova liquidação no Mercado Pago. Não use para uma venda real.</p></header>
      <div class="demo-grid"><article><h3>01 · Matrícula</h3><p>Nome, e-mail, senha própria e vínculo com plano. Exemplo: Alex · Demonstração.</p><button type="button" class="btn btn-secondary" data-demo-page="alunos">Ver alunos</button></article>
      <article><h3>02 · Plano e ficha</h3><p>Plano de R$ 99,90 por 30 dias; ficha didática com séries, repetições e pausa. O instrutor precisa individualizar o treino.</p><div class="demo-actions"><button type="button" class="btn btn-secondary" data-demo-page="planos">Ver planos</button><button type="button" class="btn btn-secondary" data-demo-page="treinos">Ver treinos</button></div></article>
      <article><h3>03 · Recebimento</h3><p>Um registro manual fictício de R$ 99,90. Os indicadores passam a considerar esse exemplo.</p><button type="button" class="btn btn-secondary" data-demo-page="pagamentos">Ver pagamentos</button></article></div>
      <article><h3>Executar o cenário</h3><p>O mesmo exemplo é reutilizado em novas tentativas: nenhum histórico é apagado. Se a conexão falhar, volte aqui e tente novamente para retomar. Use apenas um notebook para conduzir o cenário.</p>
      <div class="demo-actions"><button type="button" class="btn btn-primary" id="demo-execute">Executar exemplo completo</button><button type="button" class="btn btn-secondary" data-demo-page="dashboard">Ver dashboard</button></div>
      <p role="status" aria-live="polite" id="demo-status">Pronto para executar. Serão confirmados plano, aluno, ficha e recebimento.</p></article></section>`;
    container.querySelectorAll('[data-demo-page]').forEach(button => button.addEventListener('click', () => App.navigateTo(button.dataset.demoPage)));
    const button = container.querySelector('#demo-execute'), status = container.querySelector('#demo-status');
    const current = () => {
      try { this.assertActor(actor); return status.isConnected && App.currentPage === 'demo-presentation'; }
      catch { return false; }
    };
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      button.disabled = true;
      try {
        this.assertActor(actor);
        await navigator.locks.request(`fitflow-presentation-v1:${actor.id}`, { mode: 'exclusive' }, () =>
          Auth.withCookieLock(() => this.execute(actor, message => { if (current()) status.textContent = message; })));
      } catch (error) {
        if (current()) status.textContent = `Execução interrompida. ${error.message || 'Confira sua conexão e os registros antes de retomar.'}`;
      } finally { if (current()) button.disabled = false; }
    });
  },
};
