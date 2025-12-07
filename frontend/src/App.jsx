import { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Box } from "@mui/material";
import Topbar from "./Topbar";
import MonsterList from "./MonsterList";


const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#2196f3" },
    background: {
      default: "#0d1117",
      paper: "#161b22",
    },
  },
});


export default function App() {
  const [search, setSearch] = useState("");


  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <Topbar search={search} setSearch={setSearch} />
        <Box
          component="main"
          sx={{ flexGrow: 1, overflowY: "auto", p: 3 }}
        >
          <MonsterList search={search} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}