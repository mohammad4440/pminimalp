"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import {
  getIconButtonUtilityClass,
  iconButtonClasses,
} from "@mui/material/IconButton";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";

setComponentColorClasses(iconButtonClasses, getIconButtonUtilityClass);

export const muiIconButtonCustomization: Components<Theme>["MuiIconButton"] = {
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      return {
        transition: `${theme.transitions.create("background-color", {
          duration: theme.transitions.duration.shortest,
        })}, ${theme.transitions.create(["box-shadow", "border-color"], {
          duration: theme.transitions.duration.short,
        })}`,

        variants: [
          ...Object.entries(theme.palette).filter(
            createSimplePaletteValueFilter() as () => boolean,
          ),
          ["standard"],
        ].map(([color]) => ({
          props: { color },
          style: componentVariantStyles(color, "text")(theme, {
            omitBackgroundProperty: true,
          }),
        })),
      };
    }),
  },
};

export interface IconButtonPropsVariantStyleOverrides {}

declare module "@mui/material/IconButton" {
  interface IconButtonPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface IconButtonClasses extends ComponentColorClasses {}
}
