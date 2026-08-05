import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch(
        "https://6a2faa38a7f8866418d4bf71.mockapi.io/loginidandpassword/UseridandPassowrd"
      );
      const data = await res.json();
      const user = data.find(
        (u) => u.name === username && u.Password === password
      );

      if (user) {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/app/home");
      } else {
        alert("Login Failed");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        p: 2
      }}
    >
      <Container maxWidth="xs">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Stack spacing={3}>
            <Box textAlign="center">
              <Typography variant="h4" component="h1" color="primary">
                Foodify Login
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Sign in to continue to Foodify
              </Typography>
            </Box>

            <TextField
              fullWidth
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              variant="outlined"
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              variant="outlined"
            />

            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleLogin}
            >
              Login
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;