import {
  ComponentsOverrides,
  ComponentsProps,
  ComponentsVariants,
} from "@/UI/styles/components";
import {
  NavComponentName,
  NavigationBarOwnerState,
  NavItemComponentName,
  NavItemDefOwnerState,
} from "../NavigationBar";
import { LabelComponentName, LabelOwnerState } from "../Label";
import { ScrollbarComponentName } from "@/UI/material/Scrollbar";
import { SnackbarComponentName } from "../Snackbar";

export interface RuiComponents<Theme = unknown> {
  /** Scrollbar */
  [ScrollbarComponentName]?: {
    defaultProps?: ComponentsProps[typeof ScrollbarComponentName];
    styleOverrides?: ComponentsOverrides<
      Theme,
      LabelOwnerState
    >[typeof ScrollbarComponentName];
    variants?: ComponentsVariants<Theme>[typeof ScrollbarComponentName];
  };
  /** Label */
  [LabelComponentName]?: {
    defaultProps?: ComponentsProps[typeof LabelComponentName];
    styleOverrides?: ComponentsOverrides<
      Theme,
      LabelOwnerState
    >[typeof LabelComponentName];
    variants?: ComponentsVariants<Theme>[typeof LabelComponentName];
  };
  /** Snackbar */
  [SnackbarComponentName]?: {
    defaultProps?: ComponentsProps[typeof SnackbarComponentName];
    styleOverrides?: ComponentsOverrides<Theme>[typeof SnackbarComponentName];
    variants?: ComponentsVariants<Theme>[typeof SnackbarComponentName];
  };
  /** NavigationBar */
  [NavComponentName]?: {
    defaultProps?: ComponentsProps[typeof NavComponentName];
    styleOverrides?: ComponentsOverrides<
      Theme,
      NavigationBarOwnerState
    >[typeof NavComponentName];
    variants?: ComponentsVariants<
      Theme,
      NavigationBarOwnerState
    >[typeof NavComponentName];
  };
  /** NavigationBar NavItem */
  [NavItemComponentName]?: {
    defaultProps?: ComponentsProps[typeof NavItemComponentName];
    styleOverrides?: ComponentsOverrides<
      Theme,
      NavItemDefOwnerState
    >[typeof NavItemComponentName];
    variants?: ComponentsVariants<
      Theme,
      NavItemDefOwnerState
    >[typeof NavItemComponentName];
  };
}

declare module "@mui/material/styles" {
  interface Components extends RuiComponents {}
}
