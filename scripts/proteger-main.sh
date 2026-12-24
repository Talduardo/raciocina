#!/usr/bin/env bash
# Aplica no GitHub as regras de proteção da main usando o GitHub CLI (gh).
# Requer: gh instalado e logado (gh auth login), permissão de administrador no repositório
# e um plano que ofereça regras de proteção (repositórios privados exigem plano pago).
# Uso: bash scripts/proteger-main.sh
set -euo pipefail
repo=$(gh repo view --json nameWithOwner -q .nameWithOwner)
echo "Repositório: $repo"

gh repo edit "$repo" --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false --delete-branch-on-merge

gh api -X POST "repos/$repo/rulesets" --input - <<'JSON'
{
  "name": "proteger-main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    { "type": "pull_request", "parameters": {
        "required_approving_review_count": 1,
        "dismiss_stale_reviews_on_push": true,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": true } },
    { "type": "required_status_checks", "parameters": {
        "strict_required_status_checks_policy": true,
        "required_status_checks": [ { "context": "CI" }, { "context": "Convencoes" } ] } }
  ]
}
JSON
echo "Regras aplicadas. Confira em Settings > Rules > Rulesets."
