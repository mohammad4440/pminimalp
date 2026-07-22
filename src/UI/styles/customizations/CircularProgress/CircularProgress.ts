"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";
import {
  circularProgressClasses,
  getCircularProgressUtilityClass,
} from "@mui/material/CircularProgress";

setComponentColorClasses(
  circularProgressClasses,
  getCircularProgressUtilityClass,
  true,
);

export const muiCircularProgressCustomization: Components<Theme>["MuiCircularProgress"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        variants: [
          ...Object.entries(theme.palette).filter(
            createSimplePaletteValueFilter() as () => boolean,
          ),
          ["default"],
          ["standard"],
        ].map(([color]) => ({
          props: { color },
          style: componentVariantStyles(color, "text", {
            disableMouseHover: true,
          })(theme),
        })),
      })),
    },
  };

declare module "@mui/material/CircularProgress" {
  interface CircularProgressPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface CircularProgressClasses extends ComponentColorClasses<true> {}
}
