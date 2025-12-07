import { Box, Typography, Stack, Chip, Divider, IconButton } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';


export default function MonsterModal({ monster }) {
  if (!monster) return null;


  return (
    <Box sx={{ p: 3, bgcolor: "#071018", color: "#fff", minWidth: { xs: 300, md: 600 } }}>
      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <IconButton href="#" onClick={(e) => e.currentTarget.closest('dialog')?.close?.()}>
          <CloseIcon sx={{ color: 'white' }} />
        </IconButton>
      </Box>


      <Box sx={{ display: "flex", gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: '0 0 320px' }}>
          <img src={monster.img} alt={monster.name} style={{ width: '100%', height: 320, objectFit: 'contain' }} />
        </Box>


        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ mb: 1 }}>
            {monster.name}
          </Typography>
          <Typography variant="subtitle1" color="skyblue" sx={{ mb: 2 }}>
            {monster.species}
          </Typography>


          <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap' }}>
            {(monster.elements || []).map((e) => (
              <Chip key={e} label={e} size="small" />
            ))}
          </Stack>


          <Divider sx={{ my: 1 }} />


          <Typography variant="h6">Weaknesses</Typography>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            {Object.entries(monster.weaknesses || {}).map(([k, v]) => (
              <Chip key={k} label={`${k}: ${v}/3`} size="small" />
            ))}
          </Box>


          <Typography variant="h6">Ailments</Typography>
          <Box sx={{ mb: 2 }}>
            {(monster.ailments || []).join(', ') || 'None'}
          </Box>


          <Typography variant="body1">{monster.description}</Typography>
        </Box>
      </Box>
    </Box>
  );
}