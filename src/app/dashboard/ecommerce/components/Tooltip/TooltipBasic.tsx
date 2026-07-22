import * as React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

const TooltipBasic = () => {
  return (
    <Stack gap={2} flexDirection={"row"}>
      <Typography>Tooltip</Typography>

      <Tooltip title="Add">
        <Button color="info" variant="outlined" size="small">
          Button
        </Button>
      </Tooltip>
    </Stack>
  );
};

export default TooltipBasic;
