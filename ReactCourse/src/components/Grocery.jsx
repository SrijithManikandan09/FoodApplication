import { Box, Button, Container, Paper, Typography } from "@mui/material";

const Grocery = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4, textAlign: "center" }}>
          <Typography variant="h4" color="primary" fontWeight={800} gutterBottom>
            🛒 Grocery Store
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Fresh groceries delivered to your door.
          </Typography>
          <Typography variant="h6" color="secondary" fontWeight={700} sx={{ mb: 4 }}>
            🚧 We’re launching very soon!
          </Typography>
          <Button variant="contained" color="primary" size="large">
            Notify Me 🔔
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};

export default Grocery;