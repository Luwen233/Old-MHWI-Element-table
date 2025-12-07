import { useState, useEffect } from "react";
import { Grid, Dialog, Typography, Box } from "@mui/material";
import MonsterCard from "./MonsterCard";
import MonsterModal from "./MonsterModal";
import { API_URL } from "./api";


export default function MonsterList({ search }) {
  const [monsters, setMonsters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);


  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`${API_URL}/monsters`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setMonsters(data);
      })
      .catch((e) => console.error("Failed to load monsters:", e))
      .finally(() => !cancelled && setLoading(false));
    return () => (cancelled = true);
  }, []);


  const q = search.trim().toLowerCase();
  const filtered = monsters.filter((m) => {
    if (!q) return true;
    if ((m.name || "").toLowerCase().includes(q)) return true;
    if ((m.species || "").toLowerCase().includes(q)) return true;
    if ((m.elements || []).some((el) => el.toLowerCase().includes(q))) return true;
    if ((m.ailments || []).some((al) => al.toLowerCase().includes(q))) return true;
    return false;
  });


  return (
    <>
      <Box sx={{ mb: 2 }}>
        {loading ? (
          <Typography>Loading monsters...</Typography>
        ) : (
          <Typography variant="subtitle1">Showing {filtered.length} monsters</Typography>
        )}
      </Box>


      <Grid container spacing={3}>
        {filtered.map((m) => (
          <Grid item xs={12} sm={6} md={4} key={m._id || m.name}>
            <MonsterCard monster={m} onClick={() => setSelected(m)} />
          </Grid>
        ))}
      </Grid>


      <Dialog open={!!selected} onClose={() => setSelected(null)} maxWidth="md">
        {selected && <MonsterModal monster={selected} />}
      </Dialog>
    </>
  );
}