"use client";

import { Box, Stack, TextField, Typography } from "@mui/material";
import * as React from "react";
import { textFieldVariant } from "./TextFieldsBasic";

const TextFieldsMultiLine = () => {
  return (
    <Box width={"100%"}>
      <Stack gap={3} width={350} mt={10}>
        <Typography variant="h6">Text Field MultiLine</Typography>

        <TextField
          variant={textFieldVariant}
          label="Multiline"
          multiline
          defaultValue="Controlled"
          color="standard"
        />

        <TextField
          variant={textFieldVariant}
          label="Multiline placeholder"
          multiline
          color="standard"
        />

        <TextField
          variant={textFieldVariant}
          label="Multiline placeholder"
          multiline
          color="standard"
          defaultValue={"Default Value"}
          rows={4}
        />
      </Stack>
    </Box>
  );
};

export default TextFieldsMultiLine;
