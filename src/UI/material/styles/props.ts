import {
  ScrollbarComponentName,
  ScrollBarProps,
} from "@/UI/material/Scrollbar";
import { LabelComponentName, LabelProps } from "../Label";
import { SnackbarComponentName, SnackbarProps } from "../Snackbar";
import {
  NavComponentName,
  NavigationBarProps,
  NavItemComponentName,
  NavTreeItemProps,
} from "../NavigationBar";

export interface RuiComponentsPropsList {
  [ScrollbarComponentName]: ScrollBarProps;
  [LabelComponentName]: LabelProps;
  [SnackbarComponentName]: SnackbarProps;
  [NavComponentName]: NavigationBarProps;
  [NavItemComponentName]: Omit<NavTreeItemProps, "itemId">;
}

declare module "@mui/material/styles" {
  interface ComponentsPropsList extends RuiComponentsPropsList {}
}
