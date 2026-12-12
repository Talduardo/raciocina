"use client";
import { Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { PageHead, Panel, Status } from "@/components/ui";
import { fd, myAts, sent } from "@/lib/selectors";
import { useStore } from "@/lib/store";
export default function Lista() {
  const { db, me } = useStore(), L = myAts(db, me!.id);
  return (
    <>
      <PageHead title="Atividades" sub="Atividades publicadas nas suas turmas." />
      <Stack spacing={1.5}>{L.map((a) => <Panel key={a.id}><Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={1.5}><Box><Typography fontWeight={600}>{a.titulo}</Typography><Typography variant="body2" color="text.secondary">Vence {fd(a.fim)} · {a.modo}</Typography></Box><Stack direction="row" gap={1} alignItems="center"><Status s={sent(db, a.id, me!.id) ? "Enviada" : "Pendente"} /><Button size="small" variant="outlined" component={Link} href={`/aluno/atividades/${a.id}`}>Abrir</Button></Stack></Stack></Panel>)}{!L.length && <Panel>Sem atividades.</Panel>}</Stack>
    </>
  );
}
