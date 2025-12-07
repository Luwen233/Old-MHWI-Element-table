import { Box, TextField, InputAdornment } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';


export default function HeroBanner({ search, setSearch }) {
    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: { xs: 220, md: 300 },
                backgroundImage: `url(/assets/ui/iceborne-logo.webp)`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                pb: { xs: 3, md: 6 },
            }}
        >
            <TextField
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search monsters by name, element, or trait..."
                variant="outlined"
                fullWidth
                sx={{
                    maxWidth: 720,
                    mx: 2,
                    backgroundColor: "rgba(6,6,7,0.55)",
                    borderRadius: 6,
                    input: { color: "white" },
                }}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: "white" }} />
                        </InputAdornment>
                    ),
                }}
            />
        </Box>
    );
}