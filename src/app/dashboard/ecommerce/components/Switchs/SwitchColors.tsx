import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import { componentColors } from "@/UI/styles/theme";
import Switch from "@mui/material/Switch";
import capitalize from "@/UI/utils/capitalize";
import React from "react";

const SwitchColors = () => {
  return (
    <>
      <Stack flexDirection="column">
        {componentColors.map((color, i) => (
          <FormControlLabel
            key={i}
            control={<Switch defaultChecked color={color} />}
            label={capitalize(color)}
          />
        ))}

        <FormControlLabel
          control={<Switch color={"standard"} />}
          label={"No Check"}
        />
      </Stack>

      <Stack flexDirection="column">
        {componentColors.map((color, i) => (
          <FormControlLabel
            control={<Switch defaultChecked color={color} disabled />}
            label={capitalize(color)}
            key={i}
          />
        ))}

        <FormControlLabel
          control={<Switch color={"standard"} disabled />}
          label={"No Check"}
        />
      </Stack>
    </>
  );
};

export default SwitchColors;
