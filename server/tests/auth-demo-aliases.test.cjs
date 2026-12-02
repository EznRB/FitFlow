const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function harness() {
  const requests = [];
  const values = new Map();
  const context = vm.createContext({
    window: { addEventListener() {} },
    navigator: { locks: { request: async (_name, _options, action) => action() } },
    localStorage: {
      getItem: key => values.get(key) || null,
      setItem: (key, value) => values.set(key, value),
      removeItem: key => values.delete(key),
    },
    API: { post: async (endpoint, body) => {
      requests.push({ endpoint, ...body });
      return { data: { user: { id: 1, name: 'Fixture' } } };
    } },
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../../client/js/auth.js'), 'utf8') + '\nglobalThis.auth = Auth;', context);
  return { auth: context.auth, requests };
}

for (const [identifier, expected] of [
  ['admin', 'admin@fitflow.test'], ['instrutor', 'instrutor@fitflow.test'],
  ['aluno', 'aluno@fitflow.test'], [' ADMIN ', 'admin@fitflow.test'],
  ['pessoa@academia.com', 'pessoa@academia.com'], ['administrator', 'administrator'],
  ['toString', 'toString'],
]) {
  test(`login ${identifier} envia identificador esperado e preserva senha`, async () => {
    const h = harness();
    await h.auth.login(identifier, 'senha-fixture');
    assert.equal(h.requests.length, 1);
    assert.equal(h.requests[0].endpoint, '/auth/login');
    assert.equal(h.requests[0].email, expected);
    assert.equal(h.requests[0].password, 'senha-fixture');
  });
}

test('campo aceita acesso curto sem validação de e-mail do navegador', () => {
  const html = fs.readFileSync(path.join(__dirname, '../../client/index.html'), 'utf8');
  assert.match(html, /<input type="text" id="login-email"[^>]*autocomplete="username"/);
});
