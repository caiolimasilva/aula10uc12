// Código legado funcional, porém cheio de Code Smells:
// Números mágicos, ifs aninhados (Hadouken), variáveis ruins e duplicação.
// Missão: Refatore mantendo 100% dos testes em legado-espaguete.test.js passando!

function proc(u, p) {
  let r = 0;
  if (u != null) {
    if (u.ativo == true) {
      if (p != null) {
        if (p.itens.length > 0) {
          for (let i = 0; i < p.itens.length; i++) {
            r = r + p.itens[i].v * p.itens[i].q;
          }
          if (u.tipo == 1) {
            r = r - r * 0.15;
          } else if (u.tipo == 2) {
            r = r - r * 0.05;
          }
          if (r < 100) {
            r = r + 20;
          }
          return Number(r.toFixed(2));
        } else {
          return 0;
        }
      } else {
        return 0;
      }
    } else {
      return 0;
    }
  } else {
    return 0;
  }
}

module.exports = { proc };
