import Shimmer from "./Shimmer";
import { useRestaurantMenu } from "../utils/useRestaurantMenu";
import { useParams } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Paper,
  Typography
} from "@mui/material";

const Restromenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

  if (!resInfo) return <Shimmer />;

  const restaurantInfo =
    resInfo?.cards?.find((c) => c?.card?.card?.info)?.card?.card?.info;
  const { name, cuisines, costForTwo } = restaurantInfo || {};
  const regularCards =
    resInfo?.cards?.find((c) => c.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards;
  const itemCardsMenu = regularCards
    ?.map((c) => c.card?.card)
    ?.filter((c) => c?.itemCards)
    ?.flatMap((c) => c.itemCards);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2 }}>
      <Container maxWidth="md">
        <Paper elevation={4} sx={{ p: 4, mb: 4, borderRadius: 4 }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {name || "Restaurant"}
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {cuisines?.join(", ") || "No cuisines available"}
          </Typography>
          <Typography variant="h6" color="primary">
            Cost for Two: ₹{costForTwo ? costForTwo / 100 : "--"}
          </Typography>
        </Paper>

        <Typography variant="h5" fontWeight={700} sx={{ mb: 3 }}>
          🍽 Menu
        </Typography>

        <Grid container spacing={3}>
          {itemCardsMenu?.length > 0 ? (
            itemCardsMenu.map((item) => {
              const info = item?.card?.info;
              const price = info?.defaultPrice || info?.price || 0;
              return (
                <Grid item xs={12} key={info?.id}>
                  <Paper
                    elevation={2}
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      p: 3,
                      borderRadius: 3,
                      transition: "box-shadow 0.2s",
                      '&:hover': { boxShadow: 6 }
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {info?.name}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Typography variant="subtitle1" color="secondary" fontWeight={700}>
                        ₹{price / 100}
                      </Typography>
                      <Button variant="outlined" color="success" size="small">
                        ADD
                      </Button>
                    </Box>
                  </Paper>
                </Grid>
              );
            })
          ) : (
            <Typography color="text.secondary" align="center" sx={{ width: "100%" }}>
              No menu available
            </Typography>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default Restromenu;