"use client";

import {
  getInputBaseUtilityClass,
  inputBaseClasses,
} from "@mui/material/InputBase";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import { memoTheme } from "@/UI/material/utils";
import { pxToRem } from "@/UI/utils/font";

setComponentColorClasses(inputBaseClasses, getInputBaseUtilityClass, true);

export const muiInputBaseCustomization: Components<Theme>["MuiInputBase"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => ({
      "--disabled-color": (theme.vars || theme).palette.action.disabled,
      lineHeight: "24px",

      [`&.${inputBaseClasses.disabled} svg`]: {
        color: "var(--disabled-color)",
      },
    })),
    input: memoTheme(({ theme }) => ({
      fontSize: pxToRem(15),
      height: 24,
      lineHeight: "24px",

      [theme.breakpoints.down("md")]: {
        fontSize: pxToRem(16),
        height: 24,
      },

      "&::placeholder": {
        color: (theme.vars || theme).palette.grey[500],
      },
      [`&.${inputBaseClasses.disabled}`]: {
        WebkitTextFillColor: "var(--disabled-color)",
      },
    })),
  },
};

declare module "@mui/material/InputBase" {
  interface InputBasePropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface InputBaseClasses extends ComponentColorClasses<true> {}
}
