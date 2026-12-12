"use client";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useTurma } from "@/lib/hooks";
import { useStore } from "@/lib/store";
const TABS: [string, string][] = [["Visão Geral", ""], ["Materiais", "/materiais"], ["Atividades", "/atividades"], ["Métricas", "/metricas"], ["Recomendações", "/recomendacoes"], ["Participantes", "/participantes"]];
export default function TurmaLayout({ children }: { children: React.ReactNode }) {
  const t = useTurma(), path = usePathname(), { db, update } = useStore();
  useEffect(() => { if (t && db.cur !== t.id) update((d) => { d.cur = t.id; }); }, [t, db.cur, update]);
  if (!t) return null;
  const base = `/professor/turmas/${t.id}`, i = TABS.findIndex(([, s]) => s && path.startsWith(base + s)), v = i >= 0 ? i : path === base ? 0 : false;
  return (
    <>
      <Typography variant="h4" component="h1" mb={1}><Link href="/professor/turmas">←</Link> {t.nome}</Typography>
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}><Tabs value={v} variant="scrollable" scrollButtons="auto" allowScrollButtonsMobile>{TABS.map(([n, s]) => <Tab key={n} label={n} component={Link} href={base + s} />)}</Tabs></Box>
      {children}
    </>
  );
}
