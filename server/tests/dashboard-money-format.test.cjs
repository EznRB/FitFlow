const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname, '../../client/js/app.js'), 'utf8');

test('dashboard conserva centavos e formata KPI e pagamento recente em reais', async () => {
  for (const amount of [129.9, 1234567.89, 0]) {
    const nodes = new Map();
    const node = id => {
      if (!nodes.has(id)) nodes.set(id, { textContent: '', innerHTML: '', children: [],
        style: {}, isConnected: true, appendChild(child) { this.children.push(child); } });
      return nodes.get(id);
    };
    const screen = { isConnected: true };
    const stats = { totalAlunos: 1, alunosAtivos: 1, checkinsHoje: 0, conferenciasProvedor: 0,
      receitaEstimada: amount, financeiroMes: { grossAmount: amount, netAmount: amount, adjustedAmount: 0 },
      tendencias: { labels: ['Hoje'], data: [1] }, atividades: [],
      pagamentosRecentes: [{ nome: 'Aluno', valor: amount, descricao: `Pagamento de R$ ${amount.toFixed(2)}`,
        data: '2026-11-28T12:00:00Z' }] };
    const context = vm.createContext({ Intl, App: { currentPage: 'dashboard' },
      Auth: { user: { id: 1, role: 'admin' }, generation: 1 },
      API: { get: async () => ({ data: stats }) },
      FitFlowSecurity: { escapeHtml: value => String(value) }, window: {},
      document: { getElementById: node, querySelector: () => screen,
        createElement: () => ({ style: {} }), addEventListener() {} } });
    vm.runInContext(source.slice(source.indexOf('const DashboardView =')), context);
    const view = vm.runInContext('DashboardView', context);
    view.renderChart = () => {};
    await view.inicializar();
    const expected = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(amount);
    assert.equal(node('kpi-receita-estimada').textContent, expected);
    const payment = node('pagamentos-list').children[0].innerHTML;
    assert.ok(payment.includes(`Pagamento de ${expected}`), payment);
    assert.ok(payment.includes(`+ ${expected}`), payment);
  }
});
