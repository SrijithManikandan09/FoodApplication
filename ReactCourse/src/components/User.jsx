import { Box, Typography } from "@mui/material";

const User = ({ name }) => {
  console.log(name);
  return (
    <Box sx={{ p: 3, borderRadius: 3, bgcolor: "background.paper", boxShadow: 3 }}>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Name: Srijith
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" gutterBottom>
        Location: Bangalore
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Contact: @SrijithManikandan
      </Typography>
    </Box>
  );
};

export default User;
