"use client";
import { Button, Stack } from "@mui/material";
import { useStore } from "@/lib/store";
import type { Rec } from "@/lib/types";
export default function RecActions({ r }: { r: Rec }) {
  const { update } = useStore();
  const set = (st: Rec["st"], acao?: string) => update((d) => { const x = d.recs.find((y) => y.id === r.id)!; x.st = st; if (acao) x.acao = acao; });
  return (
    <Stack direction="row" gap={1} flexWrap="wrap">
      <Button size="small" variant="contained" onClick={() => set("aceita")}>Aceitar</Button>
      <Button size="small" variant="outlined" onClick={() => { const n = prompt("Editar ação sugerida:", r.acao); if (n?.trim()) set("editada", n.trim()); }}>Editar</Button>
      <Button size="small" variant="outlined" onClick={() => set("adiada")}>Adiar</Button>
      <Button size="small" variant="outlined" onClick={() => set("rejeitada")}>Rejeitar</Button>
    </Stack>
  );
}
