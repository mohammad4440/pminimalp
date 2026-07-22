import React from "react";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { MenuItem } from "@mui/material";
import TextField, { TextFieldVariants } from "@mui/material/TextField";

export const textFieldVariant: TextFieldVariants = "outlined";

const TextFieldsBasic = () => {
  return (
    <Box width={"100%"}>
      <Stack gap={3} width={350}>
        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Size"
          size="small"
          defaultValue="Small"
        />

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Size"
          defaultValue="Normal"
        />

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Select"
          select
          defaultValue={"..."}
        >
          {/* <option value={"one"}>One</option>
          <option value={"two"}>Two</option>
          <option value={"three"}>Three</option>
          <option value={"four"}>Four</option> */}
          <MenuItem color="primaryMain" value="one">
            One
          </MenuItem>
          <MenuItem color="primaryMain" value="two">
            Two
          </MenuItem>
          <MenuItem color="primaryMain" value="three">
            Three
          </MenuItem>
          <MenuItem color="primaryMain" value="four">
            Four
          </MenuItem>
        </TextField>

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Inactive"
        />

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Activated"
          required
          defaultValue={"2Minimal"}
        />

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Password"
          type="password"
          defaultValue={"2Minimal"}
        />

        <TextField
          fullWidth
          color="standard"
          variant={textFieldVariant}
          label="Disabled"
          disabled
          defaultValue={"2Minimal"}
        />
      </Stack>
    </Box>
  );
};

export default TextFieldsBasic;
