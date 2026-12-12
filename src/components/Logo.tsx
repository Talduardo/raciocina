import { Stack, Typography } from "@mui/material";
export default function Logo({ size = 22, color = "primary.main", stacked = false }: { size?: number; color?: string; stacked?: boolean }) {
  return (
    <Stack direction={stacked ? "column" : "row"} alignItems="center" spacing={1} sx={{ color }}>
      <svg width={size * 1.5} height={size * 1.25} viewBox="0 0 34 28" aria-hidden="true"><path d="M17 0l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f2c14e" /><path d="M1 11q10 0 15 7v9Q10 21 1 22zM33 11q-10 0-15 7v9q6-6 15-5z" fill="currentColor" /></svg>
      <Typography component="span" sx={{ fontFamily: '"Fraunces", Georgia, serif', fontWeight: 700, fontSize: size, color: "inherit" }}>Raciocina</Typography>
    </Stack>
  );
}
