import LinearProgress from "@mui/material/LinearProgress";
import Stack from "@mui/material/Stack";
import { componentColors } from "@/UI/styles/theme";
import React from "react";

const LinearProgresses = () => {
  return (
    <>
      <Stack gap={4} width={"60%"} my={5} mx={2}>
        {componentColors.map((color) => (
          <LinearProgress color={color} />
        ))}
      </Stack>

      <Stack gap={4} width={"60%"} my={5} mx={2}>
        {componentColors.map((color) => (
          <LinearProgress
            color={color}
            variant="determinate"
            value={40}
            valueBuffer={60}
          />
        ))}
      </Stack>

      <Stack gap={4} width={"60%"} my={5} mx={2}>
        {componentColors.map((color) => (
          <LinearProgress
            color={color}
            variant="buffer"
            value={40}
            valueBuffer={60}
          />
        ))}
      </Stack>

      <Stack gap={4} width={"60%"} my={5} mx={2}>
        {componentColors.map((color) => (
          <LinearProgress color={color} variant="query" />
        ))}
      </Stack>
    </>
  );
};

export default LinearProgresses;
