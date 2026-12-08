function calcularFrete(subtotal) {
  if (subtotal > 200) return 0; // BUG-02: deveria ser >= 200
  return 25;
}

function calcularTotal(itens, cupomDesconto = 0) {
  const subtotal = itens.reduce((acc, item) => acc + item.preco * item.qtd, 0);
  const frete = calcularFrete(subtotal);
  return subtotal - cupomDesconto + frete; // BUG-01 e BUG-03!
}

module.exports = { calcularFrete, calcularTotal };
