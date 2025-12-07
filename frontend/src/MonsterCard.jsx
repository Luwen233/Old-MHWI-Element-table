import { Card, CardMedia, CardContent, Typography, Chip, Stack } from "@mui/material";


export default function MonsterCard({ monster, onClick }) {
  return (
    <Card onClick={onClick} sx={{ cursor: "pointer", bgcolor: "#0b1220" }}>
      <CardMedia
        component="img"
        height="200"
        image={monster.img}
        alt={monster.name}
        sx={{ objectFit: "contain", p: 2, backgroundColor: "#071022" }}
      />
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {monster.name}
        </Typography>
        <Typography variant="body2" color="gray" sx={{ mb: 1 }}>
          {monster.species}
        </Typography>


        <Stack direction="row" spacing={1} sx={{ mt: 1, flexWrap: "wrap" }}>
          {(monster.elements || []).slice(0, 3).map((el) => (
            <Chip key={el} label={el} size="small" />
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}