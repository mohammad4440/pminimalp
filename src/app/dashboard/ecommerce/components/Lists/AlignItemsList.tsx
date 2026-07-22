import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import useTheme from "@/UI/styles/useTheme";
import { createMinimalAssetsUrls } from "@/UI/styles/theme";
import { BeachAccessRounded } from "@/UI/icons/minimal";

export default function AlignItemsList() {
  const assetsUrls = createMinimalAssetsUrls();

  return (
    <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar color="default">
            <BeachAccessRounded color="default"/>
          </Avatar>
        </ListItemAvatar>

        <ListItemText primary="Photos" secondary={"Jan 9, 2014"} />
      </ListItem>

      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Remy Sharp" src={assetsUrls.avatars["avatar-2"]} />
        </ListItemAvatar>

        <ListItemText primary="Work" secondary={"Jan 7, 2014"} />
      </ListItem>

      <ListItem alignItems="flex-start">
        <ListItemAvatar>
          <Avatar alt="Remy Sharp" src={assetsUrls.avatars["avatar-3"]} />
        </ListItemAvatar>

        <ListItemText primary="Vacation" secondary={"July 20, 2014"} />
      </ListItem>
    </List>
  );
}
