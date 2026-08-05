import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography
} from "@mui/material";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(name, email, message);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2 }}>
      <Container maxWidth="lg">
        <Paper elevation={4} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box>
                <Typography variant="h4" color="primary" gutterBottom>
                  Contact Us 📞
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  We'd love to hear from you! Whether you have a question, feedback, or suggestion, feel free to reach out.
                </Typography>
                <Box component="section" sx={{ mt: 3 }}>
                  <Typography variant="subtitle1" color="secondary" fontWeight={700}>
                    📍 Address
                  </Typography>
                  <Typography>Bangalore, Karnataka, India</Typography>
                </Box>
                <Box component="section" sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" color="secondary" fontWeight={700}>
                    📧 Email
                  </Typography>
                  <Typography>support@foodify.com</Typography>
                </Box>
                <Box component="section" sx={{ mt: 2 }}>
                  <Typography variant="subtitle1" color="secondary" fontWeight={700}>
                    📞 Phone
                  </Typography>
                  <Typography>+91 77081 23582</Typography>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h5" color="text.primary" fontWeight={700} gutterBottom>
                ✉️ Send us a message
              </Typography>
              <Box component="form" onSubmit={handleSubmit} sx={{ display: "grid", gap: 2 }}>
                <TextField
                  label="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Your Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                />
                <TextField
                  label="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  fullWidth
                  multiline
                  rows={5}
                />
                <Button type="submit" variant="contained" color="primary" size="large">
                  Send Message 🚀
                </Button>
                <Typography variant="body2" color="text.secondary" align="center">
                  We usually respond within 24 hours 😊
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Contact;
