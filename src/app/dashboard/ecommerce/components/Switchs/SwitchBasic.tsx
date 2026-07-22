import Stack from "@mui/material/Stack";
import Switch from "@mui/material/Switch";
import React from "react";

const SwitchBasic = () => {
  return (
    <Stack flexDirection="row">
      <Switch defaultChecked />
      <Switch />
      <Switch disabled />
      <Switch disabled defaultChecked />
      <Switch color="standard" />

      <Switch defaultChecked size="small" sx={{ mt: "auto" }} />
    </Stack>
  );
};

export default SwitchBasic;
