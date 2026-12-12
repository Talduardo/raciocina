"use client";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { theme } from "@/theme";
import { StoreProvider } from "@/lib/store";
export default function Providers({ children }: { children: React.ReactNode }) {
  return <AppRouterCacheProvider><ThemeProvider theme={theme}><CssBaseline /><StoreProvider>{children}</StoreProvider></ThemeProvider></AppRouterCacheProvider>;
}
