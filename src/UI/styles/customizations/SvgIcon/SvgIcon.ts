"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import { getSvgIconUtilityClass, svgIconClasses } from "@mui/material/SvgIcon";
import componentVariantStyles from "../../componentVariantStyles";

setComponentColorClasses(svgIconClasses, getSvgIconUtilityClass, true);

export const muiSvgIconCustomization: Components<Theme>["MuiSvgIcon"] = {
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
        })(theme, {
          omitBackgroundProperty: true,
        }),
      })),
    })),
  },
};

declare module "@mui/material/SvgIcon" {
  interface SvgIconPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface SvgIconClasses extends ComponentColorClasses<true> {}
}
