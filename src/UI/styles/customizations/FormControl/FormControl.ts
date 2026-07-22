"use client";

import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";

export const muiFormControlCustomization: Components<Theme>["MuiFormControl"] =
  {
    defaultProps: {
      color: "standard",
    },
  };

declare module "@mui/material/FormControl" {
  interface FormControlPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
}
