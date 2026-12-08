const test = require('node:test');
const assert = require('node:assert');
const { proc } = require('./legado-espaguete');

test('retorna 0 para usuario nulo ou inativo', () => {
  assert.strictEqual(proc(null, { itens: [] }), 0);
  assert.strictEqual(proc({ ativo: false }, { itens: [{ v: 50, q: 1 }] }), 0);
});

test('calcula pedido VIP (tipo 1) com 15% desconto e frete gratis acima de 100', () => {
  assert.strictEqual(proc({ ativo: true, tipo: 1 }, { itens: [{ v: 200, q: 1 }] }), 170);
});

test('calcula pedido padrão (tipo 2) com 5% desconto e frete 20 abaixo de 100', () => {
  assert.strictEqual(proc({ ativo: true, tipo: 2 }, { itens: [{ v: 50, q: 1 }] }), 67.5);
});
