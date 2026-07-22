import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import React from "react";

const RadioButtonsSizes = () => {
  return (
    <Stack gap={2} flexDirection={"row"}>
      <RadioGroup sx={{ flexDirection: "row" }}>
        <FormControlLabel
          value="normal"
          control={<Radio defaultChecked />}
          label="Normal"
        />
        <FormControlLabel
          value="small"
          control={<Radio size="small" />}
          label="Small"
        />
      </RadioGroup>
    </Stack>
  );
};

export default RadioButtonsSizes;
