#!/usr/bin/env bash
# Faz commit de todas as mudanças e envia para o GitHub.
# Uso: ./enviar-github.sh "mensagem do commit"   (sem mensagem, o script pergunta)
set -euo pipefail
cd "$(dirname "$0")"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "A pasta $(pwd) ainda não é um repositório Git."
  [ -f package.json ] || { echo "Também não achei o package.json aqui. Mova este script para a pasta do projeto e rode de novo."; exit 1; }
  read -rp "Configurar o Git nesta pasta agora? (s/n): " r
  [ "$r" = "s" ] || exit 1
  git init -q -b main
fi
if ! git remote get-url origin >/dev/null 2>&1; then
  read -rp "Cole a URL do repositório no GitHub (https://github.com/usuario/repo.git): " url
  [ -n "$url" ] || { echo "URL vazia."; exit 1; }
  git remote add origin "$url"
  # Se o GitHub já tem código (ex.: enviado pelo site), alinha o histórico sem apagar seus arquivos locais
  if git fetch -q origin main 2>/dev/null; then git reset -q origin/main; echo "Histórico do GitHub sincronizado com a sua pasta."; fi
fi
branch=$(git branch --show-current)
[ -n "$branch" ] || { echo "Nenhuma branch ativa."; exit 1; }

# A main é protegida: o código entra por Pull Request. Para o primeiro envio do repositório: PERMITIR_MAIN=1 bash enviar-github.sh "mensagem"
if { [ "$branch" = "main" ] || [ "$branch" = "master" ]; } && [ "${PERMITIR_MAIN:-0}" != "1" ]; then
  echo "Você está na branch $branch, que é protegida. Crie uma branch de trabalho:"
  echo "  git switch -c feat/F1-02C-descricao-curta"
  echo "Depois rode este script de novo e abra o Pull Request no GitHub."
  exit 1
fi

git add -A

# Segurança: nunca enviar segredos nem node_modules
bloqueados=$(git diff --cached --name-only | grep -E '(^|/)(\.env(\..*)?|node_modules/)' | grep -v '\.env\.example$' || true)
if [ -n "$bloqueados" ]; then
  git reset -q
  echo "Envio cancelado. Estes arquivos não devem ir para o GitHub:"; echo "$bloqueados"
  echo "Adicione-os ao .gitignore e rode de novo."; exit 1
fi

if [ -z "$(git config user.email)" ] || [ -z "$(git config user.name)" ]; then
  echo "Configure seu nome e e-mail do Git (uma vez):"
  echo '  git config --global user.name "Seu Nome"'; echo '  git config --global user.email "voce@exemplo.com"'; exit 1
fi
msg="${1:-}"
if git diff --cached --quiet; then
  echo "Nenhuma mudança nova para commitar."
else
  if [ -z "$msg" ]; then
    read -rp "Mensagem do commit (Enter para usar a data): " msg || true
    msg="${msg:-Atualização $(date '+%d/%m/%Y %H:%M')}"
  fi
  git commit -q -m "$msg"
  echo "Commit criado: $msg"
fi

echo "Enviando para origin/$branch..."
if ! git push -u origin "$branch"; then
  echo "O envio falhou. Se o GitHub tem mudanças que você não tem, rode: git pull --rebase origin $branch  e tente de novo."
  exit 1
fi
if [ "$branch" = "main" ] || [ "$branch" = "master" ]; then
  echo "Pronto! Código enviado. A Netlify fará o deploy automaticamente."
else
  echo "Pronto! Branch enviada. Abra o Pull Request no GitHub (título no formato tipo(escopo): descrição) e preencha o modelo."
fi