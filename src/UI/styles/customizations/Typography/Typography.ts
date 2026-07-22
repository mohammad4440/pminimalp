"use client";

import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";

export const muiTypographyCustomization: Components<Theme>["MuiTypography"] =
  {};

declare module "@mui/material/Typography" {
  interface TypographyPropsColorOverrides
    extends Record<Exclude<ComponentColorKey, "default" | "standard">, true> {}
}
