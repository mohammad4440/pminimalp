"use client";

import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";

export const muiTextFieldCustomization: Components<Theme>["MuiTextField"] = {
  defaultProps: {
    color: "standard",
  },
};

declare module "@mui/material/TextField" {
  interface TextFieldPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
}
