"use client";
import { Button, Stack, TextField, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { PageHead, Panel } from "@/components/ui";
import { useStore } from "@/lib/store";
export default function Config() {
  const { me, update, reset } = useStore(), r = useRouter();
  return (
    <>
      <PageHead title="Configurações" sub="Dados da sua conta de demonstração." />
      <Stack spacing={2} maxWidth={560}>
        <Panel title="Perfil"><Stack component="form" spacing={2} onSubmit={(e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const n = String(new FormData(e.currentTarget).get("nome")).trim(); if (n) update((d) => { d.users.find((u) => u.id === me!.id)!.nome = n; }); }}><TextField name="nome" label="Nome" defaultValue={me!.nome} required /><Button type="submit" variant="contained">Salvar</Button></Stack></Panel>
        <Panel title="Dados de exemplo"><Typography color="text.secondary" mb={2}>Os dados ficam apenas neste navegador.</Typography><Button variant="outlined" color="error" onClick={() => { if (confirm("Restaurar os dados de exemplo? Tudo que você criou será apagado.")) { reset(); r.push("/"); } }}>Restaurar dados de exemplo</Button></Panel>
      </Stack>
    </>
  );
}
