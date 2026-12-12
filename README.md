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
O tutor funciona hoje em modo **simulado**. Para usar uma LLM:

1. Defina `NEXT_PUBLIC_AI_MODE=api` em `.env.local` (e nas variáveis da Netlify). O chat passa a chamar `POST /api/tutor`.
2. Implemente `src/app/api/tutor/route.ts`. A entrada é um `TutorInput` (`modo`, `etapa`, `atividade`, `materiais`, `historico`, `pergunta`) e a saída deve ser `{ "texto": "..." }`. O prompt de sistema já vem pronto em `systemPrompt(input)`.
3. Guarde a chave **somente no servidor** (`LLM_API_KEY`, sem prefixo `NEXT_PUBLIC_`).

Exemplo com a API de mensagens da Anthropic (ajuste para o seu provedor e modelo):
```ts
const r = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "content-type": "application/json", "x-api-key": process.env.LLM_API_KEY!, "anthropic-version": "2023-06-01" },
  body: JSON.stringify({
    model: process.env.LLM_MODEL, max_tokens: 700, system,
    messages: input.historico.slice(-12).map((m) => ({ role: m.r === "ia" ? "assistant" : "user", content: m.x })),
  }),
});
const d = await r.json();
return NextResponse.json({ texto: d.content?.[0]?.text ?? "" });
```
Recomendações de produto: validar a entrada, limitar tamanho do histórico, aplicar limite de uso por usuário e não registrar dados pessoais em logs.

## Publicar na Netlify
O projeto usa o runtime oficial do Next.js na Netlify (`netlify.toml` já inclui o plugin).
1. Suba o código para um repositório Git (GitHub, GitLab ou Bitbucket).
2. Na Netlify: **Add new site > Import an existing project** e escolha o repositório.
3. Comando de build: `npm run build` (já configurado). Não é preciso definir diretório de publicação.
4. Em **Site configuration > Environment variables**, adicione `NEXT_PUBLIC_AI_MODE` e, quando integrar a LLM, `LLM_API_KEY` e `LLM_MODEL`.

Observação: arrastar a pasta em *Netlify Drop* **não** funciona para este projeto, porque ele não é um site estático.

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
