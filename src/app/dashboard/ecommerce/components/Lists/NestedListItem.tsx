import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Divider from "@mui/material/Divider";
import ListItemText from "@mui/material/ListItemText";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemButton from "@mui/material/ListItemButton";
import ListSubheader from "@mui/material/ListSubheader";
import Collapse from "@mui/material/Collapse";
import { StarOutlineRounded } from "@mui/icons-material";
import { Letter, MailDuoTone, ArrowIosDownward } from "@/UI/icons/minimal";

export default function NestedListItem() {
  return (
    <>
      <List>
        <ListItemButton>
          <ListItemIcon>
            <MailDuoTone />
          </ListItemIcon>

          <ListItemText primary="Send mail" />
        </ListItemButton>

        <ListItemButton selected>
          <ListItemIcon>
            <Letter />
          </ListItemIcon>
          <ListItemText primary="Drafts" />
        </ListItemButton>

        <ListItemButton>
          <ListItemIcon>
            <Letter />
          </ListItemIcon>
          <ListItemText primary="Inbox" />
          <ArrowIosDownward fontSize="small" />
        </ListItemButton>

        <Collapse in>
          <ListSubheader>
            <ListItemButton>
              <ListItemIcon>
                <StarOutlineRounded />
              </ListItemIcon>
              <ListItemText primary="Starred" />
            </ListItemButton>
          </ListSubheader>
        </Collapse>
      </List>
    </>
  );
}
