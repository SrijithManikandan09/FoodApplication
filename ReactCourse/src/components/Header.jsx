import Logo from "../assets/Foodify.png";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography
} from "@mui/material";

const Header = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="sticky" color="inherit" elevation={3}>
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box
            component={RouterLink}
            to="/app/home"
            sx={{ display: "flex", alignItems: "center", textDecoration: "none" }}
          >
            <Box component="img" src={Logo} alt="Foodify Logo" sx={{ width: 150 }} />
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
            <Button component={RouterLink} to="/app/home" color="inherit">
              Home
            </Button>
            <Button component={RouterLink} to="/app/aboutus" color="inherit">
              About Us
            </Button>
            <Button component={RouterLink} to="/app/contact" color="inherit">
              Contact
            </Button>
            <Button component={RouterLink} to="/app/cart" color="inherit">
              Cart
            </Button>
            <Button component={RouterLink} to="/app/grocery" color="inherit">
              Grocery
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                navigate("/");
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
