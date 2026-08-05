import { Box, Container, Paper, Stack, Typography } from "@mui/material";

const About = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2 }}>
      <Container maxWidth="md">
        <Paper elevation={4} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
          <Stack spacing={4}>
            <Box textAlign="center">
              <Typography variant="h3" color="primary" fontWeight={800} gutterBottom>
                About Foodify 🍔
              </Typography>
              <Typography variant="body1" color="text.secondary" maxWidth={780} mx="auto">
                Welcome to <Typography component="span" color="primary" fontWeight={700}>Foodify</Typography>, your one-stop destination for discovering the best food around you. Whether you're craving street snacks, fine dining, or quick bites, Foodify helps you find it all in seconds.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h5" color="secondary" fontWeight={700} gutterBottom>
                🚀 Our Mission
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Our mission is simple — to make food discovery easy, fast, and enjoyable. We aim to connect people with their favorite restaurants and help them explore new cuisines effortlessly.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h5" color="secondary" fontWeight={700} gutterBottom>
                🔥 What We Offer
              </Typography>
              <Stack component="ul" spacing={1.5} sx={{ pl: 3, color: "text.secondary" }}>
                <Typography component="li">🍽️ Browse restaurants near you</Typography>
                <Typography component="li">📍 Location-based suggestions</Typography>
                <Typography component="li">⭐ Ratings & reviews</Typography>
                <Typography component="li">⚡ Fast and responsive UI</Typography>
              </Stack>
            </Box>

            <Box>
              <Typography variant="h5" color="secondary" fontWeight={700} gutterBottom>
                💡 Why Foodify?
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Foodify is built with a focus on simplicity and performance. No clutter, no confusion — just food, fast.
              </Typography>
            </Box>

            <Box>
              <Typography variant="h5" color="secondary" fontWeight={700} gutterBottom>
                👨‍💻 About the Developer
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Hi, I’m <Typography component="span" color="primary" fontWeight={700}>Srijith</Typography>, a passionate Front-End Developer building Foodify as part of my learning journey. This project helps me explore React, APIs, and real-world UI/UX principles.
              </Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" align="center">
              Made with ❤️ and 😋 using React
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default About;