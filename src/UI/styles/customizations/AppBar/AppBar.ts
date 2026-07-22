"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorKey,
  ComponentColorClasses,
  Theme,
  setComponentColorClasses,
} from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";
import { appBarClasses, getAppBarUtilityClass } from "@mui/material/AppBar";

setComponentColorClasses(appBarClasses, getAppBarUtilityClass);
export const muiAppBarCustomization: Components<Theme>["MuiAppBar"] = {
  defaultProps: {
    color: "default",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      return {
        boxShadow: "none",

        variants: [
          ...Object.entries(theme.palette).filter(
            createSimplePaletteValueFilter() as () => boolean,
          ),
          ["default"],
          ["standard"],
        ].map(([color]) => ({
          props: { color },
          style: componentVariantStyles(color, "inverted", {
            disableMouseHover: true,
            backgroundColor: "lighter",
          })(theme),
        })),
      };
    }),
  },
};

declare module "@mui/material/AppBar" {
  interface AppBarPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface AppBarClasses extends ComponentColorClasses {}
}
