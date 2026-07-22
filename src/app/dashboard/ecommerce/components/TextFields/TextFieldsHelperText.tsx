import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import React from "react";
import { textFieldVariant } from "./TextFieldsBasic";

const TextFieldsHelperText = () => {
  return (
    <Box width={"100%"}>
      <Stack gap={3} width={350} mt={10}>
        <Typography variant="h6">Text Field HelperText</Typography>

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          label="Helper Text"
          defaultValue={"2Minimal"}
          helperText="Helper Text"
        />

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          label="Error"
          defaultValue={"2Minimal"}
          helperText="Error Text"
          error
          slotProps={{ inputLabel: { shrink: true } }}
        />
      </Stack>
    </Box>
  );
};

export default TextFieldsHelperText;
