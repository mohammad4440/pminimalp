import Radio from "@mui/material/Radio";
import Stack from "@mui/material/Stack";
import React from "react";

const RadioButtonsBasic = () => {
  return (
    <Stack gap={2} flexDirection={"row"}>
      <Radio checked />
      <Radio />
      <Radio disabled />
    </Stack>
  );
};

export default RadioButtonsBasic;
