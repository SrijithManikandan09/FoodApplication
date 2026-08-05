import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Divider,
  Typography
} from "@mui/material";

const RestaurantCard = ({ restro }) => {
  return (
    <Card
      elevation={3}
      sx={{
        width: "100%",
        borderRadius: 3,
        overflow: "hidden",
        transition: "transform 0.25s, box-shadow 0.25s",
        '&:hover': {
          transform: "translateY(-4px)",
          boxShadow: 6
        }
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia component="img" height="220" image={restro.image} alt={restro.name} />
        <Box
          sx={{
            position: "absolute",
            bottom: 16,
            left: 16,
            bgcolor: "success.main",
            color: "common.white",
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontWeight: 600,
            fontSize: 14
          }}
        >
          ⭐ {restro.avgRating}
        </Box>
      </Box>
      <CardContent>
        <Typography variant="h6" component="h3" noWrap gutterBottom>
          {restro.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          📍 {restro.locality}
        </Typography>
        <Divider sx={{ my: 1 }} />
        <Typography variant="body2" color="text.secondary">
          ⏰ {restro.slaString}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default RestaurantCard;