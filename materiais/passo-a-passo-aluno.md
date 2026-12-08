# Passo a Passo do Aluno — Aula 10 (08/12/2026 · Aulas 09 + 10)

## O que você vai precisar
- **VS Code** + **Node.js** + **Git**
- Arquivos desta pasta: [`chamados-producao.md`](./chamados-producao.md), [`carrinho.js`](./carrinho.js), [`carrinho.test.js`](./carrinho.test.js), [`legado-espaguete.js`](./legado-espaguete.js), [`legado-espaguete.test.js`](./legado-espaguete.test.js) e [`situacao-problema.md`](./situacao-problema.md)

---

## Parte A — Pesquisa + Mão na Massa: Hotfix & Testes de Regressão
1. **Pesquisa explícita:** *Por que escrever o teste e vê-lo FALHAR antes de corrigir o código, e por que não misturar refatorações grandes num hotfix?*
   - **Aprendizado palpável:** provar que o teste realmente pega o bug e evitar efeito dominó em produção.
2. Leia os 3 bugs em [`chamados-producao.md`](./chamados-producao.md).
3. Crie a branch `git checkout -b hotfix/bugs-carrinho`.
4. Em [`carrinho.test.js`](./carrinho.test.js), adicione **3 testes de regressão** reproduzindo os bugs e rode:
   ```bash
   node --test materiais/carrinho.test.js
   ```
   Confirme que os **3 novos testes FALHAM**!
5. Corrija [`carrinho.js`](./carrinho.js) (total mínimo `0`, frete `>= 200`, erro se `qtd <= 0`) e rode novamente `node --test materiais/carrinho.test.js` até dar **5/5 pass**.
6. Commite com `fix(carrinho): corrige total negativo, frete >= 200 e qtd invalida`.

---

## Parte B — Pesquisa + Mão na Massa: Refatoração Segura & Code Smells
1. **Pesquisa explícita:** *O que são Early Return e Números Mágicos no `refactoring.guru`, e qual cuidado ter ao usar IA para refatorar?*
   - **Aprendizado palpável:** limpar código Hadouken mantendo 100% do comportamento intacto.
2. Rode os testes do legado **antes** de mexer em qualquer linha:
   ```bash
   node --test materiais/legado-espaguete.test.js
   ```
3. Abra [`legado-espaguete.js`](./legado-espaguete.js) e refatore em pequenos passos:
   - Aplique **Early Return** no topo (`if (!usuario?.ativo) return 0;`, etc.).
   - Crie constantes (`DESCONTO_VIP = 0.15`, `DESCONTO_PADRAO = 0.05`, `FRETE_PADRAO = 20`, `VALOR_FRETE_GRATIS = 100`).
   - Dê nomes claros às variáveis mantendo `module.exports = { proc }`.
4. Rode `node --test materiais/legado-espaguete.test.js` a cada passo garantindo **100% verde**.
5. Commite com `refactor(legado): aplica early return e constantes semanticas`.

---

## Parte C — Estudo de Caso (Situação-Problema)
- Abram [`situacao-problema.md`](./situacao-problema.md) (*O Hotfix da Sexta no Código Espaguete*) e respondam em squad (+ Atividade Extra se terminarem antes!).

---

## Checklist Final de Conclusão
- [ ] Escrevi os 3 testes em `carrinho.test.js`, vi falharem, corrigi `carrinho.js` e obtive `5/5 pass`.
- [ ] Refatorei `legado-espaguete.js` (Early Return + constantes) com `legado-espaguete.test.js` 100% verde.
- [ ] Fiz commits no padrão `fix:` e `refactor:`.
- [ ] Resolvi em squad o estudo de caso em [`situacao-problema.md`](./situacao-problema.md).
