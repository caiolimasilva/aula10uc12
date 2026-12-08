# Estudo de Caso (Situação-Problema) — Aula 10: O Hotfix da Sexta no Código Espaguete

> **Tempo sugerido em squad:** 45 minutos  
> **Objetivo:** Resolver um incidente realista conectando **tudo o que vocês aprenderam na UC12 até hoje (Aulas 01 a 10: Hotfix, Testes de Regressão, Code Smells e Refatoração Segura)**.

---

## O Cenário (Leia com atenção)

Na sexta-feira às **18h10**, um desenvolvedor corrigiu um bug de frete grátis direto na branch `main` sem escrever nenhum teste automatizado. Ao abrir o módulo de cálculo, ele encontrou uma função de **180 linhas** com 6 `if`s aninhados (Hadouken), variáveis chamadas `r` e `p`, e o número `0.15` repetido em 4 lugares. Ele aproveitou para "dar uma limpadinha" em 4 funções vizinhas e subiu como `v1.4.0`.

No fim de semana, o caos estourou:
1. **Regressão Grave (Total Negativo):** Ao mexer no código espaguete sem testes, cupons maiores que o subtotal passaram a gerar **total negativo (`-R$ 45,00`)**, causando erro `500` no gateway.
2. **Lentidão Paralela:** A tela de pedidos demorava **6 segundos** (150 queries sequenciais em loop).
3. **Logs e Vazamento:** O servidor gravou `"erro no cupom do cpf 444.555.666-77"` em texto solto, sem JSON e sem `correlation_id`.
4. **Conflito de Versão & Pressão Comercial:** A `main` já tem 12 commits experimentais que **não** podem ir para produção, e o comercial pediu para mudar o desconto VIP de `15%` para `20%` na segunda!

---

## Missão do Squad (Entreguem a Solução Integrada)

### 1. Triagem, Tipo de Manutenção e Kanban (Aulas 01 e 02)
- Classifiquem as demandas (bug do cupom, lentidão, refatoração do legado e novo desconto de 20%) nos **4 tipos de manutenção**.
- Definam a prioridade (`P1`–`P4`) na matriz **Impacto × Urgência** e como separar no **Kanban** (com WIP limit) o hotfix urgente da refatoração/evolução.

### 2. Ciclo Seguro de Hotfix & Regressão (Aula 09)
- Qual passo a passo exato seguir para corrigir o total negativo **vendo o teste falhar primeiro**?
- Por que foi um erro grave refatorar o código espaguete **junto** com o hotfix urgente?
- Como criar a branch `hotfix/...` sem levar os 12 commits experimentais da `main`?

### 3. Code Smells, Dívida Técnica & Refatoração Segura (Aula 10 — Hoje)
- Quais **Code Smells** existem nesse módulo legado e qual é o **pré-requisito obrigatório** antes de refatorá-lo?
- Como aplicar **Early Return**, **Extract Function** e **Constantes Semânticas** para preparar o código antes da mudança de 15% → 20% (e como revisar caso usem IA)?

### 4. Diagnóstico, Logs, Git & Versionamento (Aulas 04 a 08)
- Como reproduzir no **VS Code Debugger** (Breakpoint Condicional + Watch), reescrever o log em **JSON seguro (LGPD)** e eliminar as 150 queries em loop?
- Qual prefixo **Conventional Commit**, dígito **SemVer** (`v1.4.0` → `?`) e registro no **`CHANGELOG.md`** usar para o hotfix vs. para a refatoração?

### 5. Comunicação e Blameless Postmortem (Aula 03)
- Escrevam um comunicado curto (3–4 linhas) para clientes/diretoria e apliquem os **5 Porquês** + **3 ações preventivas** com dono e DoD.

---

## Atividade Extra (Bônus — para quem terminar antes do horário)

1. **Teste + Fix + Refactor:** Escrevam o teste `node:test` que falha reproduzindo `-45`, a correção com `Math.max(0, ...)` e um trecho de código aplicando **Early Return** + constante `DESCONTO_VIP`.
2. **Checklist de PR Seguro:** Criem 5 itens obrigatórios de Code Review para barrar hotfixes sem teste e código espaguete com números mágicos.
