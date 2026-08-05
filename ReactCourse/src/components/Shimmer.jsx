import { Box, Container, Grid, Paper, Skeleton } from "@mui/material";

const Shimmer = () => {
  return (
    <Box sx={{ bgcolor: "background.default", minHeight: "100vh", py: 6, px: 2 }}>
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          {Array.from({ length: 12 }).map((_, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
              <Paper elevation={3} sx={{ borderRadius: 3, overflow: "hidden" }}>
                <Skeleton variant="rectangular" height={220} />
                <Box sx={{ p: 2 }}>
                  <Skeleton width="80%" />
                  <Skeleton width="60%" />
                  <Skeleton width="40%" />
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Shimmer;