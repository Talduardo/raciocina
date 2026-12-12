"use client";
import { Box, Button, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { Panel } from "@/components/ui";
import { useTurma } from "@/lib/hooks";
import { uid, useStore } from "@/lib/store";
import type { Material } from "@/lib/types";
export default function MaterialForm() {
  const t = useTurma(), { mid } = useParams<{ mid: string }>(), { db, update } = useStore(), r = useRouter();
  if (!t) return null;
  const m = db.mat.find((x) => x.id === mid && x.t === t.id);
  const save = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, v = Object.fromEntries(new FormData(f)) as Record<string, string>, file = (f.elements.namedItem("arq") as HTMLInputElement).files?.[0];
    let txt = v.txt;
    if (file && /\.(txt|md|csv)$/i.test(file.name) && file.size < 2e5) txt = (txt ? txt + "\n" : "") + (await file.text());
    const d = { t: t.id, titulo: v.titulo.trim(), desc: v.desc, tipo: v.tipo as Material["tipo"], assunto: v.assunto, vis: v.vis as Material["vis"], txt, arq: file?.name ?? m?.arq ?? "" };
    update((x) => { const a = x.mat.find((y) => y.id === m?.id); if (a) Object.assign(a, d); else x.mat.push({ id: uid(), ...d }); });
    r.push(`/professor/turmas/${t.id}/materiais`);
  };
  return (
    <Panel title={m ? "Editar Material" : "Novo Material"}>
      <Stack component="form" onSubmit={save} spacing={2}>
        <TextField name="titulo" label="Título" defaultValue={m?.titulo} required /><TextField name="desc" label="Descrição" defaultValue={m?.desc} />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField select name="tipo" label="Tipo" defaultValue={m?.tipo ?? "Texto"}>{["Texto", "Link", "Arquivo"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField>
          <TextField name="assunto" label="Assunto" defaultValue={m?.assunto} />
          <TextField select name="vis" label="Visibilidade" defaultValue={m?.vis ?? "Publicado"}>{["Publicado", "Rascunho"].map((x) => <MenuItem key={x} value={x}>{x}</MenuItem>)}</TextField>
        </Stack>
        <TextField name="txt" label="Conteúdo (texto, link ou trecho usado pelo tutor)" defaultValue={m?.txt} multiline minRows={4} />
        <Box><Button component="label" variant="outlined">Escolher arquivo<input hidden type="file" name="arq" /></Button><Typography variant="caption" display="block" color="text.secondary" mt={0.5}>.txt, .md e .csv têm o texto lido; outros formatos guardam só o nome.</Typography></Box>
        <Stack direction="row" gap={1}><Button href={`/professor/turmas/${t.id}/materiais`} variant="outlined">Cancelar</Button><Button type="submit" variant="contained" color="secondary">Salvar</Button></Stack>
      </Stack>
    </Panel>
  );
}
