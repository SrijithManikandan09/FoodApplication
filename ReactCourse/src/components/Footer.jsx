import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Grid, Link, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box component="footer" sx={{ bgcolor: "background.paper", mt: 8, borderTop: 1, borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h5" color="primary" fontWeight={700} gutterBottom>
              Foodify
            </Typography>
            <Typography color="text.secondary">
              Delivering your favorite food fast & fresh 🍕
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" color="secondary" fontWeight={700} gutterBottom>
              Quick Links
            </Typography>
            <Box sx={{ display: "grid", gap: 1 }}>
              {[
                { label: "Home", to: "/app/home" },
                { label: "About Us", to: "/app/aboutus" },
                { label: "Contact Us", to: "/app/contact" },
                { label: "Cart", to: "/app/cart" },
                { label: "Grocery", to: "/app/grocery" }
              ].map((link) => (
                <Link
                  component={RouterLink}
                  to={link.to}
                  key={link.to}
                  color="text.primary"
                  underline="hover"
                  sx={{ fontWeight: 500 }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" color="secondary" fontWeight={700} gutterBottom>
              Contact
            </Typography>
            <Typography color="text.secondary">📧 foodify@gmail.com</Typography>
            <Typography color="text.secondary">📞 +91 7708123582</Typography>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ borderTop: 1, borderColor: "divider", py: 2, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} Foodify. All rights reserved.
        </Typography>
      </Box>
    </Box>
  );
};

export default Footer;
