const test = require('node:test');
const assert = require('node:assert');
const { calcularTotal } = require('./carrinho');

test('calcula total normal com frete', () => {
  const total = calcularTotal([{ preco: 50, qtd: 2 }], 0);
  assert.strictEqual(total, 125);
});

// Adicione aqui os 3 testes de regressao (BUG-01, BUG-02, BUG-03) e rode: node --test
