import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import { componentColors } from "@/UI/styles/theme";
import React from "react";

const CircularProgresses = () => {
  return (
    <Stack flexDirection={"row"} gap={2} my={5} mx={2}>
      {componentColors.map((color) => (
        <CircularProgress size={40} color={color} />
      ))}
    </Stack>
  );
};

export default CircularProgresses;
