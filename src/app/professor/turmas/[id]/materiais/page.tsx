"use client";
import { Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { PageHead, Panel, Status } from "@/components/ui";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
export default function Materiais() {
  const t = useTurma(), { db, update } = useStore();
  if (!t) return null;
  const L = db.mat.filter((m) => m.t === t.id);
  return (
    <>
      <PageHead title="Materiais da Turma" sub="Organize os conteúdos da disciplina." action={<Button component={Link} href={`/professor/turmas/${t.id}/materiais/nova`} variant="contained" color="secondary">+ Adicionar material</Button>} />
      <Stack spacing={1.5}>{L.map((m) => <Panel key={m.id}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1.5}><Box><Typography fontWeight={600}>{m.titulo}</Typography><Typography variant="body2" color="text.secondary">{m.assunto} · {m.tipo}{m.arq && ` · ${m.arq}`}</Typography></Box><Stack direction="row" gap={1} alignItems="center"><Status s={m.vis} /><Button size="small" variant="outlined" component={Link} href={`/professor/turmas/${t.id}/materiais/${m.id}`}>Editar</Button><Button size="small" color="error" onClick={() => confirm("Excluir material?") && update((d) => { d.mat = d.mat.filter((x) => x.id !== m.id); })}>Excluir</Button></Stack></Stack></Panel>)}{!L.length && <Panel>Nenhum material.</Panel>}</Stack>
    </>
  );
}
