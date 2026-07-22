import React from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import { componentColors } from "@/UI/styles/theme";
import capitalize from "@/UI/utils/capitalize";

const RadioButtonsColors = () => {
  return (
    <FormControl>
      <FormLabel id="demo-form-control-label-placement" color="default">
        Colors
      </FormLabel>

      <RadioGroup
        aria-labelledby="demo-form-control-label-placement"
        name="position"
        defaultValue="top"
      >
        {componentColors.map((color, i) => (
          <FormControlLabel
            key={i}
            value={color}
            control={<Radio color={color} />}
            label={capitalize(color)}
          />
        ))}
        <FormControlLabel
          value={"disabled"}
          disabled
          control={<Radio color={"error"} disabled />}
          label="Disabled"
        />
      </RadioGroup>
    </FormControl>
  );
};

export default RadioButtonsColors;
