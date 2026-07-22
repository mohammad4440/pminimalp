import { EyeClosed, Share, User } from "@/UI/icons/minimal";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import React from "react";
import InputAdornment from "@mui/material/InputAdornment";
import { FormHelperText } from "@mui/material";
import { textFieldVariant } from "./TextFieldsBasic";

const TextFieldsAdroments = () => {
  return (
    <Box width={"100%"}>
      <Stack gap={3} width={350} mt={10}>
        <Typography variant="h6">Text Field Adroments</Typography>

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          label="Enabled"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <User />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          variant={textFieldVariant}
          disabled
          color="standard"
          label="Disabled"
          defaultValue={"Default Value"}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <User />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          label="Width normal TextField"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Share />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          placeholder="End adornment"
          helperText="Weight"
          hiddenLabel
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Share />
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          fullWidth
          variant={textFieldVariant}
          color="standard"
          label="Password"
          type="password"
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <User />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton sx={{ margin: "0 -6px 0 0" }}>
                    <EyeClosed />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </Stack>
    </Box>
  );
};

export default TextFieldsAdroments;
