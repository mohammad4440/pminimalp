import * as React from "react";
import List from "@mui/material/List";
import ListItemText from "@mui/material/ListItemText";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Checkbox from "@mui/material/Checkbox";

export default function ControlsList() {
  return (
    <List
      sx={{
        width: "100%",
        overflow: "auto",
      }}
      dense
    >
      <ListItemButton>
        <ListItemIcon>
          <Checkbox checked={true} tabIndex={-1} disableRipple />
        </ListItemIcon>

        <ListItemText primary={`List item 1`} />
      </ListItemButton>

      <ListItemButton>
        <ListItemIcon>
          <Checkbox checked={false} tabIndex={-1} disableRipple />
        </ListItemIcon>

        <ListItemText primary={`List item 1`} />
      </ListItemButton>

      <ListItemButton>
        <ListItemIcon>
          <Checkbox checked={false} tabIndex={-1} disableRipple />
        </ListItemIcon>

        <ListItemText primary={`List item 1`} />
      </ListItemButton>

      <ListItemButton>
        <ListItemIcon>
          <Checkbox checked={false} tabIndex={-1} disableRipple />
        </ListItemIcon>

        <ListItemText primary={`List item 1`} />
      </ListItemButton>
    </List>
  );
}
