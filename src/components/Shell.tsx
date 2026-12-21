"use client";
import { AppBar, Avatar, Badge, Box, Drawer, IconButton, InputBase, List, ListItemButton, ListItemIcon, ListItemText, Snackbar, Toolbar, Typography } from "@mui/material";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import Bell from "@mui/icons-material/NotificationsNone";
import Home from "@mui/icons-material/HomeOutlined";
import Groups from "@mui/icons-material/GroupsOutlined";
import Task from "@mui/icons-material/AssignmentOutlined";
import Folder from "@mui/icons-material/FolderOutlined";
import Chart from "@mui/icons-material/InsightsOutlined";
import Bulb from "@mui/icons-material/LightbulbOutlined";
import Cog from "@mui/icons-material/SettingsOutlined";
import Bot from "@mui/icons-material/SmartToyOutlined";
import Chat from "@mui/icons-material/ChatBubbleOutline";
import Lock from "@mui/icons-material/LockOutlined";
import Out from "@mui/icons-material/Logout";
import Logo from "./Logo";
import { useStore } from "@/lib/store";
import { myAts, oriHref, sent } from "@/lib/selectors";
import type { Role } from "@/lib/types";
const W = 264;
export default function Shell({ role, children }: { role?: Role; children: React.ReactNode }) {
  const { me, db, logout } = useStore(), path = usePathname(), r = useRouter(), [open, setOpen] = useState(false), [msg, setMsg] = useState("");
  if (!me) return null;
  const P = (role ?? me.role) === "p", cur = db.turmas.find((t) => t.id === db.cur && t.prof === me.id)?.id ?? db.turmas.find((t) => t.prof === me.id)?.id;
  const tl = (s: string) => (cur ? `/professor/turmas/${cur}/${s}` : "/professor/turmas");
  const items = P
    ? [["Dashboard", "/professor", <Home key="1" />], ["Minhas Turmas", "/professor/turmas", <Groups key="2" />], ["Atividades", tl("atividades"), <Task key="3" />], ["Materiais", tl("materiais"), <Folder key="4" />], ["Métricas", tl("metricas"), <Chart key="5" />], ["Recomendações", tl("recomendacoes"), <Bulb key="6" />], ["Configurações", "/professor/configuracoes", <Cog key="7" />], ["Privacidade", "/consentimento", <Lock key="8" />]]
    : [["Início", "/aluno", <Home key="1" />], ["Atividades", "/aluno/atividades", <Task key="2" />], ["Estudo orientado", oriHref(db, me.id), <Bot key="3" />], ["Conversa livre", "/aluno/conversa", <Chat key="4" />], ["Privacidade", "/consentimento", <Lock key="5" />]];
  const best = items.filter(([, h]) => path === h || path.startsWith(h + "/")).sort((a, b) => (b[1] as string).length - (a[1] as string).length)[0]?.[1];
  const pend = P ? db.recs.filter((x) => x.st === "pendente").length : myAts(db, me.id).filter((a) => !sent(db, a.id, me.id)).length;
  const nav = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", color: "#fff", background: "linear-gradient(180deg,#123b2a,#0b281b)", p: 2 }}>
      <Box px={1} pb={3}><Logo color="#fff" /></Box>
      <List sx={{ flex: 1 }}>
        {items.map(([n, h, i]) => (
          <ListItemButton key={n as string} component={Link} href={h as string} selected={best === h} onClick={() => setOpen(false)} sx={{ borderRadius: 3, mb: 0.5, color: "#ffffffcc", "&.Mui-selected,&.Mui-selected:hover": { bgcolor: "secondary.main", color: "primary.main", fontWeight: 600 } }}>
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>{i as React.ReactNode}</ListItemIcon><ListItemText primary={n as string} />
          </ListItemButton>
        ))}
      </List>
      <ListItemButton onClick={() => { logout(); r.push("/"); }} sx={{ borderTop: "1px solid #ffffff22", borderRadius: 0, color: "#fff", pt: 2 }}>
        <Avatar sx={{ bgcolor: "secondary.main", color: "primary.main", width: 34, height: 34, mr: 1.5, fontWeight: 700 }}>{me.nome[0]}</Avatar><ListItemText primary={me.nome} secondary="Sair" slotProps={{ secondary: { sx: { color: "#ffffffaa" } } }} /><Out fontSize="small" />
      </ListItemButton>
    </Box>
  );
  return (
    <Box sx={{ display: "flex", minHeight: "100dvh" }}>
      <Drawer variant="temporary" open={open} onClose={() => setOpen(false)} ModalProps={{ keepMounted: true }} sx={{ display: { xs: "block", lg: "none" }, "& .MuiDrawer-paper": { width: "min(84vw,300px)", border: 0 } }}>{nav}</Drawer>
      <Drawer variant="permanent" open sx={{ display: { xs: "none", lg: "block" }, width: W, flexShrink: 0, "& .MuiDrawer-paper": { width: W, border: 0 } }}>{nav}</Drawer>
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: "blur(10px)", bgcolor: "#f7f4eee6" }}>
          <Toolbar sx={{ gap: 1.5, px: { xs: 2, md: 5 } }}>
            <IconButton aria-label="Abrir menu" onClick={() => setOpen(true)} sx={{ display: { lg: "none" }, border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "#fff" }}><MenuIcon /></IconButton>
            <Box component="form" onSubmit={(e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const q = String(new FormData(e.currentTarget).get("bq") ?? "").trim(); if (q) r.push(`/busca?q=${encodeURIComponent(q)}`); }} sx={{ flex: 1, maxWidth: 440, display: "flex", alignItems: "center", bgcolor: "#fff", border: 1, borderColor: "divider", borderRadius: 99, px: 2, py: 0.5 }}>
              <SearchIcon fontSize="small" color="disabled" /><InputBase name="bq" placeholder="Buscar..." inputProps={{ "aria-label": "Buscar" }} sx={{ ml: 1, flex: 1 }} />
            </Box>
            <Box flex={1} />
            <IconButton aria-label="Notificações" onClick={() => setMsg(pend ? `${pend} ${P ? "recomendação(ões) pendente(s)" : "atividade(s) pendente(s)"}` : "Sem novidades")}><Badge badgeContent={pend} color="secondary"><Bell /></Badge></IconButton>
            <Avatar sx={{ bgcolor: "secondary.main", color: "primary.main", fontWeight: 700, display: { xs: "none", sm: "flex" } }}><Typography fontWeight={700}>{me.nome[0]}</Typography></Avatar>
          </Toolbar>
        </AppBar>
        <Box sx={{ px: { xs: 2, md: 5 }, pb: 6, pt: 2, maxWidth: 1280 }}>{children}</Box>
      </Box>
      <Snackbar open={!!msg} autoHideDuration={3000} onClose={() => setMsg("")} message={msg} />
    </Box>
  );
}
