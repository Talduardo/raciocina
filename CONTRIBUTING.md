# Como contribuir

Fluxo para duas pessoas: uma **cria** (card `C`) e a outra **revisa** (card `R`). Ninguém envia código direto para a `main`.

## Passo a passo
1. Pegue o card de criação no Trello (por exemplo `F1-02C Autenticação real`) e mova para **Em andamento**.
2. Crie a branch a partir da `main` atualizada:
   ```bash
   git switch main && git pull
   git switch -c feat/F1-02C-autenticacao
   ```
3. Faça commits pequenos, no padrão abaixo, e envie: `git push -u origin feat/F1-02C-autenticacao`.
4. Abra o Pull Request para a `main`. O modelo de PR aparece sozinho: preencha tudo e marque a Definição de Pronto. Mova o card para **Em revisão**.
5. A outra pessoa faz o card `R` correspondente: revisa o código, testa no link de preview da Netlify (inclusive no celular), checa segurança e documentação e **aprova** ou pede mudanças. Quem criou o PR não consegue aprová-lo.
6. Com a aprovação e o CI verde, faça o **Squash and merge**. A branch é apagada automaticamente. Mova os dois cards para **Pronto**.

## Branches
Formato `tipo/descricao-curta`, de preferência com o número do card.

| Tipo | Uso |
|---|---|
| `feat` | funcionalidade nova |
| `fix` | correção de erro |
| `docs` | documentação |
| `test` | testes |
| `refactor` | reorganização sem mudar comportamento |
| `chore` | manutenção, dependências, configuração |
| `ci` | pipeline e automações |

Exemplos: `feat/F1-02C-autenticacao`, `fix/chat-scroll-celular`, `docs/F0-02R-readme-fluxo`.

## Commits e título do PR
Formato `tipo(escopo): descrição no presente`, com o card entre parênteses no fim.
- `feat(auth): adiciona login com Supabase (F1-02C)`
- `fix(chat): corrige rolagem no celular`
- `docs(readme): descreve o fluxo de PRs (F0-02C)`

Como o merge é por *squash*, o **título do PR** vira a mensagem final na `main`. O CI (job `Convencoes`) confere o título do PR e o nome da branch.

## O que o CI verifica
A cada PR e a cada push na `main`: `npm ci`, `npm run typecheck` e `npm run build`. Um PR com qualquer etapa falhando **não pode ser mesclado**.

## Regras
- Nunca versionar `.env*` (exceto `.env.example`), chaves ou dados de alunos.
- Nada de dados pessoais em logs, prints ou descrições de PR.
- PRs pequenos (um card por PR). Se crescer, divida.
- Conflitos: atualize a sua branch com `git pull --rebase origin main`.
