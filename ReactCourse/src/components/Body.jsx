import RestaurantCard from "./RestaurantCard";
import Shimmer from "./Shimmer";
import { Link as RouterLink } from "react-router-dom";
import { useOnlineStatus } from "../utils/useOnlineStatus";
import { useState, useEffect } from "react";
import useRestrocard from "../utils/useRestrocard";
import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography
} from "@mui/material";

const Body = () => {
  const listofrestro = useRestrocard();
  const [filterRestro, setFilterRestro] = useState([]);
  const [searchNext, setSearchNext] = useState("");
  const [isTopRated, setIsTopRated] = useState(false);
  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    let filtered = listofrestro;
    if (searchNext.trim() !== "") {
      filtered = filtered.filter((res) =>
        res.name.toLowerCase().includes(searchNext.toLowerCase())
      );
    }
    if (isTopRated) {
      filtered = filtered.filter((res) => res.avgRating > 4.3);
    }
    setFilterRestro(filtered);
  }, [searchNext, isTopRated, listofrestro]);

  if (!onlineStatus) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "error.lighter",
          color: "error.main",
          px: 2,
          textAlign: "center"
        }}
      >
        <Typography variant="h3" gutterBottom>
          🚫 You're Offline
        </Typography>
        <Typography>Looks like your internet took a break 😌</Typography>
      </Box>
    );
  }

  if (listofrestro.length === 0) return <Shimmer />;

  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 4
          }}
        >
          <Button
            variant={isTopRated ? "contained" : "outlined"}
            color="primary"
            onClick={() => setIsTopRated(!isTopRated)}
          >
            ⭐ Top Rated
          </Button>
          <TextField
            label="Search restaurants"
            variant="outlined"
            value={searchNext}
            onChange={(e) => setSearchNext(e.target.value)}
            sx={{ width: { xs: "100%", sm: 320 } }}
          />
        </Box>

        <Grid container spacing={3}>
          {filterRestro.map((restro) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={restro.id}>
              <Box component={RouterLink} to={`/app/restromenu/${restro.id}`} sx={{ textDecoration: "none" }}>
                <RestaurantCard restro={restro} />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Body;