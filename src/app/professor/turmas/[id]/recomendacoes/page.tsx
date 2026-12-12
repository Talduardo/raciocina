"use client";
import { Button, Stack, Typography } from "@mui/material";
import { PageHead, Panel, Status } from "@/components/ui";
import RecActions from "@/components/RecActions";
import { gerarRecs } from "@/lib/recs";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
export default function Recs() {
  const t = useTurma(), { db, update } = useStore();
  if (!t) return null;
  const L = db.recs.filter((r) => r.t === t.id).reverse();
  return (
    <>
      <PageHead title="Recomendações" sub="Sugestões geradas a partir do andamento da turma." action={<Button variant="contained" color="secondary" onClick={() => update((d) => { gerarRecs(d, t.id); })}>Analisar turma</Button>} />
      <Stack spacing={1.5}>{L.map((r) => <Panel key={r.id}><Stack spacing={1.5}><Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Typography variant="body2" color="text.secondary">{r.data}</Typography><Status s={r.pri} /><Status s={r.st} /></Stack><Typography>{r.prob}</Typography><Typography><b>Ação:</b> {r.acao}</Typography>{(r.st === "pendente" || r.st === "adiada") && <RecActions r={r} />}</Stack></Panel>)}{!L.length && <Panel>Nenhuma recomendação ainda. Clique em Analisar turma.</Panel>}</Stack>
    </>
  );
}
