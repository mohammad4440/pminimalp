import usePopover from "@/UI/hooks/usePopover";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { MoreVertRounded } from "@mui/icons-material";
import React from "react";
import { Box } from "@mui/material";
import { PopoverPlacementArrow } from "@/UI/styles/customizations/Popover/PopoverPlacementArrow";

const PopoverDemo = () => {
  const { open, onOpen, onClose, anchorEl } = usePopover();
  const paperRef = React.useRef<HTMLDivElement>(null);

  return (
    <Stack gap={10} width={"100%"} flexDirection={"row"}>
      <IconButton onClick={onOpen} variant="soft">
        <MoreVertRounded />
      </IconButton>

      <Popover
        open={open}
        onClose={onClose}
        anchorEl={anchorEl}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        transformOrigin={{ horizontal: "center", vertical: "top" }}
        slotProps={{ paper: { ref: paperRef } }}
      >
        <PopoverPlacementArrow
          placement="top-center"
          open={open}
          anchorEl={anchorEl}
          paperRef={paperRef}
        />

        <Box
          sx={{
            padding: "20px",
            width: "300px",
            display: "flex",
            flexDirection: "column",
            rowGap: "10px",
          }}
        >
          <Typography variant="subtitle1" component="h2">
            Etiam feugiat lorem non metus
          </Typography>

          <Typography variant="body2" color="default">
            Fusce vulputate eleifend sapien. Curabitur at lacus ac velit ornare
            lobortis.
          </Typography>
        </Box>
      </Popover>
    </Stack>
  );
};

export default PopoverDemo;
