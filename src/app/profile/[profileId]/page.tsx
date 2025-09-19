"use client";

import { Box, Button, Typography } from "@mui/material";

export default function ProfilePage() {
  return (
    <>
      <Box p={4}>
        <Button variant="outlined" onClick={() => history.back()}>
          ⬅️ Back
        </Button>

        <Box mt={2} display="flex" gap={4}>
          <Box>
            <Typography variant="h4">Dustin Anderson</Typography>
            <Typography variant="subtitle1" color="text.secondary">
              56465-0903
            </Typography>
            <Typography variant="h5" color="green">
              Address: Apt. 789, D-block, Maple Road, LA, Unites States
            </Typography>
            <Typography variant="body1" mt={1}>
              State: Los Angeles
            </Typography>
            <Typography variant="body2" >
              City: Houston
            </Typography>
            <Typography variant="body2">Zipcode: 23567</Typography>
          </Box>
        </Box>
      </Box>
    </>
  );
}
