import { useRouteError, useNavigate } from "react-router-dom";
import { Box, Button, Container, Paper, Typography } from "@mui/material";

const Error = () => {
  const err = useRouteError();
  const navigate = useNavigate();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2 }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 4, textAlign: "center" }}>
          <Typography variant="h1" component="h1" color="error" gutterBottom>
            {err?.status || "Error"}
          </Typography>
          <Typography variant="h5" gutterBottom>
            Oops! Something went wrong 😵
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {err?.statusText || err?.message || "Unexpected error occurred"}
          </Typography>
          <Button variant="contained" color="primary" onClick={() => navigate("/app/home")}> 
            Go Back Home 🏠
          </Button>
        </Paper>
      </Container>
    </Box>
  );
};
export default Error;