"use client";
import { Box, Card, CardContent, Chip, LinearProgress, Stack, Typography } from "@mui/material";
export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={2} mb={3}><Box><Typography variant="h4" component="h1">{title}</Typography>{sub && <Typography color="text.secondary">{sub}</Typography>}</Box>{action}</Stack>;
}
export const Panel = ({ title, children }: { title?: string; children: React.ReactNode }) => <Card><CardContent sx={{ p: { xs: 2, md: 3 } }}>{title && <Typography variant="h6" mb={1.5}>{title}</Typography>}{children}</CardContent></Card>;
export const Cols = ({ c, children }: { c: object | string; children: React.ReactNode }) => <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: c, alignItems: "start", mb: 2 }}>{children}</Box>;
export const Stat = ({ label, value }: { label: string; value: string | number }) => <Card><CardContent><Typography variant="h4" component="div">{value}</Typography><Typography color="text.secondary" variant="body2">{label}</Typography></CardContent></Card>;
export const Prog = ({ label, value }: { label: string; value: number }) => <Box mb={1.5}><Stack direction="row" justifyContent="space-between"><Typography variant="body2">{label}</Typography><Typography variant="body2" fontWeight={700}>{value}%</Typography></Stack><LinearProgress variant="determinate" color="success" value={value} /></Box>;
export const Status = ({ s }: { s: string }) => <Chip size="small" label={s} color={["Publicada", "Publicado", "Ativa", "Enviada", "aceita"].includes(s) ? "success" : ["Rascunho", "Pendente", "pendente", "adiada"].includes(s) ? "warning" : "default"} variant="outlined" />;
export function Line({ p }: { p: number[] }) {
  const v = p.length ? (p.length < 2 ? [p[0], p[0]] : p) : [0, 0], n = v.length - 1, xy = v.map((y, i) => `${5 + (290 * i) / n} ${100 - y * 0.85}`).join("L");
  return <><svg viewBox="0 0 300 110" width="100%" style={{ maxHeight: 180 }} role="img" aria-label="Evolução do progresso"><path d={`M${xy}V108H5Z`} fill="#3f9a63" opacity=".15" /><path d={`M${xy}`} fill="none" stroke="#3f9a63" strokeWidth="3" /></svg><Stack direction="row" justifyContent="space-between"><Typography variant="caption" color="text.secondary">Início: {v[0]}%</Typography><Typography variant="caption" color="text.secondary">Atual: {v[n]}%</Typography></Stack></>;
}
