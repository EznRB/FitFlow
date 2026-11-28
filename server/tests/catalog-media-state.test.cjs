const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
function view() {
  const context = { URL, window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../../client/js/exercicios-catalogo.js'), 'utf8') + '\nthis.view = ExerciciosCatalogoView;', context);
  return context.view;
}
test('missing or unsafe exercise media is a truthful textual reference, not a broken image', () => {
  for (const imagem_url of [null, '', 'javascript:alert(1)', 'https://user:pass@example.com/a.png']) {
    const html = view().renderizarMidia({ nome: 'Supino', imagem_url });
    assert.ok(!html.includes('<img '));
    assert.ok(html.includes('Referência textual'));
  }
});
test('failed and already broken media reveal an accessible fallback and hide broken element', () => {
  for (const complete of [true, false]) {
    let onError;
    const fallback = { hidden: true };
    const classes = [];
    const image = { complete, naturalWidth: 0, hidden: false,
      addEventListener: (event, callback) => { assert.equal(event, 'error'); onError = callback; },
      parentElement: { classList: { add: value => classes.push(value) }, querySelector: () => fallback } };
    view().observarMidia({ querySelectorAll: () => [image] });
    if (!complete) { assert.equal(image.hidden, false); onError(); }
    assert.equal(image.hidden, true);
    assert.equal(fallback.hidden, false);
    assert.ok(classes.includes('without-image'));
  }
});
