import { AppBar, Toolbar, Typography, TextField, Box } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";


export default function Topbar({ search, setSearch }) {
    return (
        <AppBar position="static" elevation={2}>
            <Toolbar sx={{ display: "flex", gap: 2 }}>
                <Typography variant="h6" sx={{ flexShrink: 0 }}>
                    Iceborne Monster DB
                </Typography>


                <Box sx={{ position: "relative", flexGrow: 1, maxWidth: 600 }}>
                    <SearchIcon
                        sx={{ position: "absolute", top: "50%", left: 10, transform: "translateY(-50%)", opacity: 0.6 }}
                    />
                    <TextField
                        fullWidth
                        placeholder="Search monsters..."
                        variant="outlined"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{
                            input: { pl: 5 },
                            "& .MuiOutlinedInput-root": { bgcolor: "#1f2937" },
                        }}
                    />
                </Box>
            </Toolbar>
        </AppBar>
    );
}