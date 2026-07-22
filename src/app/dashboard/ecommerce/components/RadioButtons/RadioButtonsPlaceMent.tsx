import React from "react";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";

const RadioButtonsPlaceMent = () => {
  return (
    <FormControl>
      <FormLabel id="demo-form-control-label-placement" color="default">
        Placement
      </FormLabel>

      <RadioGroup
        row
        aria-labelledby="demo-form-control-label-placement"
        name="position"
        defaultValue="top"
      >
        <FormControlLabel
          value="top"
          control={<Radio />}
          label="Top"
          labelPlacement="top"
        />

        <FormControlLabel
          value="bottom"
          control={<Radio />}
          label="Bottom"
          labelPlacement="bottom"
        />

        <FormControlLabel
          value="end"
          control={<Radio />}
          label="End"
          labelPlacement="end"
        />

        <FormControlLabel
          value="start"
          control={<Radio />}
          label="Start"
          labelPlacement="start"
        />
      </RadioGroup>
    </FormControl>
  );
};

export default RadioButtonsPlaceMent;
