"use client";
import { Button, MenuItem, Stack, TextField } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Panel } from "./ui";
import { uid, useStore } from "@/lib/store";
import type { Turma } from "@/lib/types";
export default function TurmaForm({ t }: { t?: Turma }) {
  const { db, me, update } = useStore(), r = useRouter(), [err, setErr] = useState("");
  const save = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>, cod = (v.cod || uid()).trim().toUpperCase();
    if (db.turmas.some((x) => x.cod === cod && x.id !== t?.id)) return setErr("Esse código já existe.");
    const id = t?.id ?? uid(), d = { nome: v.nome.trim(), disc: v.disc, desc: v.desc, per: v.per, nivel: v.nivel, cod, status: v.status as Turma["status"] };
    update((x) => { const a = x.turmas.find((y) => y.id === id); if (a) Object.assign(a, d); else x.turmas.push({ id, prof: me!.id, ...d }); x.cur = id; });
    r.push(`/professor/turmas/${id}`);
  };
  const del = () => { if (t && confirm("Excluir esta turma e tudo que está nela?")) { update((d) => { d.turmas = d.turmas.filter((x) => x.id !== t.id); for (const k of ["mat", "ativ", "crit", "recs", "ses", "en"] as const) (d[k] as { t: string }[]) = (d[k] as { t: string }[]).filter((x) => x.t !== t.id); }); r.push("/professor/turmas"); } };
  return (
    <Panel title={t ? "Editar Turma" : "Nova Turma"}>
      <Stack component="form" onSubmit={save} spacing={2}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}><TextField name="nome" label="Nome da turma" defaultValue={t?.nome} required /><TextField select name="disc" label="Disciplina" defaultValue={t?.disc ?? "Matemática"}>{["Matemática", "Física", "Química", "Português", "História", "Outra"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField></Stack>
        <TextField name="desc" label="Descrição (opcional)" defaultValue={t?.desc} multiline minRows={2} />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField name="per" label="Período" defaultValue={t?.per ?? "2026.1"} />
          <TextField select name="nivel" label="Nível" defaultValue={t?.nivel ?? "2º Ano"}>{["1º Ano", "2º Ano", "3º Ano"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField>
          <TextField name="cod" label="Código de acesso" defaultValue={t?.cod} placeholder="Gerado automaticamente" error={!!err} helperText={err} />
          <TextField select name="status" label="Status" defaultValue={t?.status ?? "Ativa"}>{["Ativa", "Pausada", "Arquivada"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField>
        </Stack>
        <Stack direction="row" gap={1} flexWrap="wrap"><Button href={t ? `/professor/turmas/${t.id}` : "/professor/turmas"} variant="outlined">Cancelar</Button><Button type="submit" variant="contained" color="secondary">{t ? "Salvar" : "Criar Turma"}</Button>{t && <Button color="error" onClick={del}>Excluir turma</Button>}</Stack>
      </Stack>
    </Panel>
  );
}
