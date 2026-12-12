"use client";
import { Box, Stack, Typography } from "@mui/material";
import { Panel, Prog } from "@/components/ui";
import { alunos, prog } from "@/lib/selectors";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
export default function Participantes() {
  const t = useTurma(), { db } = useStore();
  if (!t) return null;
  return <Panel title="Participantes"><Typography color="text.secondary" mb={2}>Alunos entram usando o código <b>{t.cod}</b> na tela de acesso.</Typography>{alunos(db, t.id).map((u) => <Stack key={u.id} direction={{ xs: "column", sm: "row" }} justifyContent="space-between" spacing={1} py={1.5} sx={{ borderTop: 1, borderColor: "divider" }}><Box><Typography fontWeight={600}>{u.nome}</Typography><Typography variant="body2" color="text.secondary">{u.email} · {db.ses.filter((s) => s.a === u.id && s.t === t.id).length} sessões</Typography></Box><Box minWidth={{ sm: 220 }}><Prog label="Progresso" value={prog(db, t.id, u.id)} /></Box></Stack>)}</Panel>;
}
