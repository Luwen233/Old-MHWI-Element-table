import { AppBar, Toolbar, Typography, Box } from "@mui/material";


export default function AppNavbar() {
  return (
    <AppBar position="sticky" elevation={3}>
      <Toolbar>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            MH: Iceborne — Monster Database
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}