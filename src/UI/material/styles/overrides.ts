import {
  ScrollBarClassesKey,
  ScrollbarComponentName,
} from "@/UI/material/Scrollbar";
import { LabelClassKey, LabelComponentName } from "../Label";
import { SnackbarClassKey, SnackbarComponentName } from "../Snackbar";
import {
  NavComponentName,
  NavItemClassKey,
  NavItemComponentName,
  NavigationBarClassKey,
} from "../NavigationBar";

export interface RuiComponentNameToClassKey {
  [ScrollbarComponentName]: ScrollBarClassesKey;
  [LabelComponentName]: LabelClassKey;
  [SnackbarComponentName]: SnackbarClassKey;
  [NavComponentName]: NavigationBarClassKey;
  [NavItemComponentName]: NavItemClassKey;
}

declare module "@mui/material/styles" {
  interface ComponentNameToClassKey extends RuiComponentNameToClassKey {}
}
