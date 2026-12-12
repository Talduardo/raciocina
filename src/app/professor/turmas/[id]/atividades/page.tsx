"use client";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useState } from "react";
import { PageHead, Panel, Status } from "@/components/ui";
import { alunos, ativs, fd, nEntregas } from "@/lib/selectors";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
export default function Atividades() {
  const t = useTurma(), { db, update } = useStore(), [f, setF] = useState("");
  if (!t) return null;
  const L = ativs(db, t.id).filter((a) => !f || a.status === f);
  return (
    <>
      <PageHead title="Atividades da Turma" sub="Crie e gerencie as atividades da sua turma." action={<Button component={Link} href={`/professor/turmas/${t.id}/atividades/nova`} variant="contained" color="secondary">+ Criar Atividade</Button>} />
      <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>{[["Todas", ""], ["Publicadas", "Publicada"], ["Rascunhos", "Rascunho"], ["Arquivadas", "Arquivada"]].map(([n, v]) => <Chip key={n} label={n} clickable color={f === v ? "primary" : "default"} variant={f === v ? "filled" : "outlined"} onClick={() => setF(v)} />)}</Stack>
      <Stack spacing={1.5}>{L.map((a) => (
        <Panel key={a.id}><Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} spacing={1.5}>
          <Box><Link href={`/professor/turmas/${t.id}/atividades/${a.id}`}><Typography fontWeight={600}>{a.titulo}</Typography></Link><Typography variant="body2" color="text.secondary">Vence {fd(a.fim)} · {a.tipoResp} · {a.modo} · {nEntregas(db, a)}/{alunos(db, t.id).length} entregas</Typography></Box>
          <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Status s={a.status} />
            <Button size="small" variant="outlined" onClick={() => update((d) => { const x = d.ativ.find((y) => y.id === a.id)!; x.status = x.status === "Arquivada" ? "Rascunho" : "Arquivada"; })}>{a.status === "Arquivada" ? "Desarquivar" : "Arquivar"}</Button>
            <Button size="small" color="error" onClick={() => confirm("Excluir atividade?") && update((d) => { d.ativ = d.ativ.filter((x) => x.id !== a.id); d.ent = d.ent.filter((x) => x.at !== a.id); d.ses = d.ses.filter((x) => x.k !== "at:" + a.id); })}>Excluir</Button></Stack>
        </Stack></Panel>
      ))}{!L.length && <Panel>Nenhuma atividade.</Panel>}</Stack>
    </>
  );
}
