import React from "react";
import { Box, Typography } from "@mui/material";
import About from "./About";

class UserClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(this.props.name);
  }

  render() {
    const { name } = this.props;
    return (
      <Box sx={{ p: 3, borderRadius: 3, bgcolor: "background.paper", boxShadow: 3 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Name: {name}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          Location: Bangalore
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Contact: @SrijithManikandan
        </Typography>
      </Box>
    );
  }
}

export default UserClass;
