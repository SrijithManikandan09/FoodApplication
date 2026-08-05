import { Box, Container, Paper, Skeleton, Stack } from "@mui/material";

const AboutShimmer = () => {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 8, px: 2 }}>
      <Container maxWidth="md">
        <Paper elevation={4} sx={{ p: { xs: 3, md: 5 }, borderRadius: 4 }}>
          <Stack spacing={3}>
            <Skeleton variant="rounded" width="60%" height={40} />
            <Stack spacing={2}>
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="75%" />
            </Stack>
            <Skeleton variant="rounded" width="35%" height={32} />
            <Stack spacing={2}>
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="text" width="90%" />
            </Stack>
            <Skeleton variant="rounded" width="35%" height={32} />
            <Stack spacing={2}>
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="text" width="65%" />
            </Stack>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default AboutShimmer;