# 3 Chamados de Produção (Hotfix + Regressão) — Aula 09

1. **BUG-01:** Quando o cupom tem valor fixo maior que o subtotal do carrinho, `calcularTotal()` retorna **valor negativo** (ex: `-20`). Deveria retornar no mínimo `0`.
2. **BUG-02:** O frete deveria ser **grátis (`0`)** para compras a partir de `R$ 200,00`, mas exatamente em `200.00` ainda cobra `R$ 25,00` (`>` em vez de `>=`).
3. **BUG-03:** Itens com quantidade `0` ou negativa estão sendo aceitos no carrinho, distorcendo o total. Deve lançar erro (`Error`).

**Regra:** Crie a branch `hotfix/bugs-carrinho`, escreva os **3 testes em `carrinho.test.js` vendo eles falharem**, corrija `carrinho.js` e rode `node --test`!
