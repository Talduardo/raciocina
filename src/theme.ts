import { createTheme } from "@mui/material/styles";
const serif = { fontFamily: '"Fraunces", Georgia, serif', fontWeight: 700, color: "#123b2a", letterSpacing: "-0.01em" };
export const theme = createTheme({
  palette: { primary: { main: "#123b2a" }, secondary: { main: "#f2c14e", contrastText: "#123b2a" }, success: { main: "#3f9a63" }, background: { default: "#f7f4ec", paper: "#ffffff" }, text: { primary: "#1b2a22", secondary: "#6b756d" }, divider: "#ebe4d3" },
  shape: { borderRadius: 14 },
  typography: { fontFamily: '"Inter", system-ui, sans-serif', h1: serif, h2: serif, h3: serif, h4: { ...serif, fontSize: "clamp(1.5rem,1.5vw + 1rem,2rem)" }, h5: serif, h6: { ...serif, fontSize: "1.08rem" }, button: { textTransform: "none", fontWeight: 600 } },
  components: {
    MuiCssBaseline: { styleOverrides: { a: { color: "inherit", textDecoration: "none" } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 42, borderRadius: 12 } } },
    MuiCard: { defaultProps: { variant: "outlined" }, styleOverrides: { root: { borderColor: "#ebe4d3", boxShadow: "0 12px 32px -18px rgba(18,59,42,.28)" } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: "#fff", borderRadius: 12 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
    MuiLinearProgress: { styleOverrides: { root: { height: 8, borderRadius: 99, backgroundColor: "#efe8d6" }, bar: { borderRadius: 99 } } },
  },
});
