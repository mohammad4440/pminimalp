import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import ListItemIcon from "@mui/material/ListItemIcon";
import { Letter, MailDuoTone } from "@/UI/icons/minimal";
import ListItemButton from "@mui/material/ListItemButton";

export default function SimpleList() {
  return (
    <>
      <List>
        <ListItemButton alignItems="flex-start">
          <ListItemIcon>
            <MailDuoTone />
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItemButton>

        <ListItemButton alignItems="flex-start">
          <ListItemIcon>
            <Letter />
          </ListItemIcon>
          <ListItemText primary="Drafts" />
        </ListItemButton>
      </List>

      <Divider />

      <List>
        <ListItemButton alignItems="flex-start">
          <ListItemText primary="Trash" />
        </ListItemButton>

        <ListItemButton alignItems="flex-start">
          <ListItemText primary="Spam" />
        </ListItemButton>
      </List>
    </>
  );
}
