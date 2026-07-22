import React from "react";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { componentColors } from "@/UI/styles/theme";
import { TextField } from "@mui/material";
import { textFieldVariant } from "./TextFieldsBasic";

const TextFieldsColors = () => {
  return (
    <Stack gap={3} width={350} mt={10}>
      <Typography variant="h6">Text Field Colors</Typography>

      {componentColors.map((color, i) => (
        <TextField
          label="Inactive"
          variant={textFieldVariant}
          color={color}
          fullWidth
          key={i}
        />
      ))}
    </Stack>
  );
};

export default TextFieldsColors;
