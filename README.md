# Raciocina

Plataforma educacional com IA que conecta **professores** e **alunos** em um ambiente de estudo orientado.
Este repositório é um **protótipo funcional e completo em estrutura**: todas as telas, rotas e fluxos existem e funcionam, com os dados guardados no navegador e um tutor de IA **simulado**. O único ponto pendente para virar produto é conectar uma LLM (veja [Conectar sua LLM](#conectar-sua-llm)) e, depois, um banco de dados.

> Estude. Evolua. Conquiste mais.

## Sumário
- [Funcionalidades](#funcionalidades) · [Mapa de telas](#mapa-de-telas) · [Stack](#stack) · [Como rodar](#como-rodar)
- [Contas de demonstração](#contas-de-demonstração) · [Arquitetura](#arquitetura) · [Modelo de dados](#modelo-de-dados)
- [Conectar sua LLM](#conectar-sua-llm) · [Publicar na Netlify](#publicar-na-netlify) · [Limitações](#limitações-do-protótipo) · [Roadmap](#roadmap)

## Funcionalidades

**Professor**
- Cria, edita e exclui turmas (código de acesso, período, nível, status).
- Publica materiais (texto, link ou arquivo; `.txt`, `.md` e `.csv` têm o texto lido e usado pelo tutor).
- Cria atividades com objetivo de aprendizagem, material de referência, prazo e **modo de IA** (estudo orientado, conversa livre ou sem IA); salva rascunho, publica, arquiva e exclui.
- Acompanha progresso, engajamento, dificuldades e participantes; define critérios de acompanhamento e tipos de evidência.
- Recebe **recomendações** geradas a partir do andamento da turma e decide: aceitar, editar, adiar ou rejeitar.

**Aluno**
- Entra com e-mail e senha (e, opcionalmente, o código de uma turma).
- Vê atividades, prazos e materiais; salva rascunho e envia respostas.
- **Estudo orientado** em 7 etapas (diagnóstico, tentativa, orientação, justificativa, feedback, aplicação e síntese) e **conversa livre** baseada nos materiais da turma.

**Transversal:** busca, notificações, layout responsivo (celular, tablet e desktop), tema verde, creme e amarelo.

## Mapa de telas

| Perfil | Rota | Tela |
|---|---|---|
| Público | `/` | Tela inicial |
| Público | `/login/professor`, `/login/aluno` | Login do professor, entrada do aluno |
| Professor | `/professor` | Dashboard |
| Professor | `/professor/turmas`, `/nova`, `/[id]/editar` | Minhas turmas, criar e editar turma |
| Professor | `/professor/turmas/[id]` | Visão geral da turma |
| Professor | `.../materiais`, `.../materiais/[mid]` | Biblioteca, adicionar e editar material |
| Professor | `.../atividades`, `.../atividades/[aid]` | Lista, criar e editar atividade |
| Professor | `.../metricas`, `.../recomendacoes`, `.../participantes` | Métricas, recomendações, participantes |
| Professor | `/professor/configuracoes` | Perfil e restauração dos dados de exemplo |
| Aluno | `/aluno` | Dashboard |
| Aluno | `/aluno/atividades`, `/aluno/atividades/[id]` | Lista e atividade (resposta) |
| Aluno | `/aluno/estudo/[id]`, `/aluno/conversa` | Estudo orientado e conversa livre |
| Ambos | `/busca?q=` | Resultados da busca |

`[mid]` e `[aid]` aceitam `nova` para criar um registro novo.

## Stack
Next.js 15 (App Router) · React 19 · TypeScript · Material UI 6 (+ Emotion) · Fraunces e Inter (Google Fonts).

## Como rodar
Requer Node.js 20 ou superior.
```bash
npm install
cp .env.example .env.local   # opcional
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção local
npm run typecheck
```

## Fluxo de trabalho (GitHub)
A branch `main` é protegida: todo código entra por Pull Request, com 1 aprovação da outra pessoa e CI verde (`npm ci`, `typecheck` e `build`). Branches, commits, PRs e revisão estão descritos em [CONTRIBUTING.md](CONTRIBUTING.md).

### Proteger a main
Em **Settings > Rules > Rulesets > New branch ruleset** (alvo: branch padrão), ative: exigir Pull Request com 1 aprovação, descartar aprovações antigas ao novo push, exigir resolução de comentários, exigir os checks `CI` e `Convencoes`, bloquear force push e bloquear exclusão. Em **Settings > General > Pull Requests**, deixe só *Squash merging* e ative *Automatically delete head branches*. Alternativa: `bash scripts/proteger-main.sh` (requer GitHub CLI e permissão de administrador). Regras de proteção em repositório **privado** exigem um plano pago do GitHub; no plano gratuito só funcionam em repositório público.

## Contas de demonstração
Senha de todas: `senha123`

| Perfil | E-mail |
|---|---|
| Professor | `prof@raciocina.dev` |
| Aluno | `joao@raciocina.dev` (também `maria@...` e `pedro@...`) |

Código da turma de exemplo: `MAT2026`. Para recomeçar: **Configurações > Restaurar dados de exemplo**.

## Arquitetura
```
src/
├─ app/                      Rotas (App Router)
│  ├─ professor/ aluno/      Áreas protegidas (layout com Guard + Shell)
│  ├─ login/[role]/ busca/   Telas compartilhadas
│  └─ api/tutor/route.ts     Ponto de integração da LLM (stub)
├─ components/               Shell (menu responsivo), Chat, formulários, UI base
├─ lib/
│  ├─ types.ts               Modelo de dados
│  ├─ seed.ts                Dados de exemplo
│  ├─ store.tsx              Estado global + persistência (localStorage)
│  ├─ selectors.ts           Regras de leitura (progresso, engajamento...)
│  ├─ recs.ts                Geração de recomendações
│  └─ ai.ts                  Contrato do tutor + provedor simulado + prompt
└─ theme.ts                  Tema MUI
```
Decisões principais:
- **Persistência isolada** em `store.tsx`. Para trocar localStorage por API ou banco, mantenha a interface `useStore()` (`db`, `update`, `login`...) e mude só o interior.
- **Tutor isolado** atrás da interface `Tutor` (`lib/ai.ts`). Chat e telas não conhecem o provedor.
- **Regras puras** em `selectors.ts`, fáceis de testar.

## Modelo de dados
`User` (professor ou aluno) · `Turma` · matrícula (`en`) · `Material` · `Atividade` (modo de IA, prazo, status) · `Entrega` (rascunho ou enviada) · `Sessao` (mensagens do estudo ou da conversa) · `Criterio` · `Rec` (recomendação e decisão). Definições em `src/lib/types.ts`.

## Conectar sua LLM
O tutor roda em modo **simulado** por padrão. Com `NEXT_PUBLIC_AI_MODE=api`, o chat chama `POST /api/tutor`, que fala com qualquer servidor **compatível com a API OpenAI** (Ollama, llama.cpp, vLLM, LM Studio). Entrada: `TutorInput` (`src/lib/ai.ts`); saída: `{ "texto": "..." }`. O prompt já pede citações `[1]`, `[2]` e nunca envia nome ou e-mail do aluno.

### Opção gratuita: modelo aberto na sua própria máquina (Ollama)
1. Instale o [Ollama](https://ollama.com) na máquina que ficará ligada e baixe um modelo, por exemplo `ollama pull qwen3:8b` (cerca de 7 GB de VRAM em quantização 4 bits). Confira a licença do modelo.
2. Teste: `curl http://localhost:11434/v1/models`.
3. Exponha a máquina com um túnel seguro (por exemplo Cloudflare Tunnel; confira os termos do plano gratuito) e **proteja o acesso** com chave ou Cloudflare Access. Nunca abra a porta 11434 direto na internet.
4. Na Netlify, defina `NEXT_PUBLIC_AI_MODE=api`, `LLM_BASE_URL` (URL do túnel terminando em `/v1`), `LLM_MODEL` e, se houver, `LLM_API_KEY`. Faça um novo deploy.
5. Para uso contínuo: desative suspensão da máquina, configure o Ollama para iniciar com o sistema e considere nobreak. Ajuste `OLLAMA_NUM_PARALLEL` e faça um teste de carga com a turma.

Limites do protótipo: a rota `/api/tutor` é pública até existir login real no servidor, as respostas têm limite de 25 s e modelos pequenos erram mais que modelos grandes (avalie citações e se o tutor entrega a resposta final).

## Publicar na Netlify
O projeto usa o runtime oficial do Next.js na Netlify (`netlify.toml` já inclui o plugin).
1. Suba o código para um repositório Git (GitHub, GitLab ou Bitbucket).
2. Na Netlify: **Add new site > Import an existing project** e escolha o repositório.
3. Comando de build: `npm run build` (já configurado). Não é preciso definir diretório de publicação.
4. Em **Site configuration > Environment variables**, adicione `NEXT_PUBLIC_AI_MODE` e, quando integrar a LLM, `LLM_API_KEY` e `LLM_MODEL`.

Observação: arrastar a pasta em *Netlify Drop* **não** funciona para este projeto, porque ele não é um site estático.

## Privacidade e consentimento
No primeiro acesso, qualquer usuário vê um aviso (`/consentimento`) de que seus dados poderão ser usados para treinar e melhorar o Raciocina e precisa autorizar para continuar. Alunos (menores) informam o nome do responsável legal. A página também permite **revogar** a autorização (menu Privacidade). Textos e opções ficam em `src/lib/consent.ts`; preencha `CONTROLADOR` com os dados reais.

Pontos de atenção (não é aconselhamento jurídico; revise com um advogado antes de usar com pessoas reais):
- A LGPD exige, para dados de crianças, consentimento específico e em destaque de pelo menos um dos pais ou do responsável legal, e o ECA Digital (em vigor desde 17/03/2026) reforça a proteção de menores em serviços digitais. Uma caixa de seleção não comprova quem é o responsável.
- Consentimento deve ser livre, informado e para finalidade determinada. Condicionar o uso da plataforma à autorização de treinamento (`TREINO_OBRIGATORIO = true`) é a parte mais arriscada, sobretudo com menores. Mudar para `false` torna a autorização de treinamento opcional, com a plataforma funcionando nos dois casos.
- A ANPD já agiu contra o uso de dados de menores para treinar IA em outras plataformas.
- Neste protótipo o registro do consentimento fica só no navegador. Em produção, grave no servidor: usuário, responsável, versão do texto, data e revogação.

## Limitações do protótipo
- Os dados ficam no navegador de cada visitante; nada é compartilhado entre professor e alunos.
- Autenticação é só demonstração: senhas em texto simples no navegador e proteção de rotas feita no cliente. **Não use dados reais.**
- Cadastro de contas e recuperação de senha mostram apenas um aviso.
- Upload de arquivos guarda apenas o nome (texto lido em `.txt`, `.md`, `.csv`).
- Recomendações seguem uma regra simples (atividades sem entrega), sem IA.

## Roadmap
1. Conectar a LLM (acima).
2. Banco de dados (por exemplo Postgres) e autenticação real, com senhas com hash e regras de acesso no servidor.
3. Correção, notas e feedback do professor sobre as respostas.
4. Upload real de arquivos e leitura de PDF.
5. Níveis de ajuda do tutor, resumo de sessão e avaliação das respostas da IA.
6. Testes automatizados (unidade nos `selectors` e ponta a ponta nos fluxos principais).
