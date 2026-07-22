"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import {
  getSwitchUtilityClass,
  switchClasses,
  SwitchProps,
} from "@mui/material/Switch";
import { switchBaseStyles } from "./styles";
import { varAlpha } from "../../colorManipulator";

setComponentColorClasses(switchClasses, getSwitchUtilityClass, true);

export const muiSwitchCustomization: Components<Theme>["MuiSwitch"] = {
  defaultProps: {
    TouchRippleProps: {
      sx: {
        inset: 0,
      },
    } as any,
  },
  styleOverrides: {
    root: {
      alignItems: "center",
    },

    switchBase: memoTheme(({ theme }) => ({
      variants: [
        ...Object.entries(theme.palette).filter(
          createSimplePaletteValueFilter() as () => boolean,
        ),
        ["default"],
        ["standard"],
      ].map(([color]) => ({
        props: { color },
        style: switchBaseStyles(theme, color as SwitchProps["color"]),
      })),
    })),
    thumb: memoTheme(({ theme }) => ({
      width: 14,
      height: 14,
      color: (theme.vars || theme).palette.common.white,
    })),
    track: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        height: 20,
        borderRadius: 10,
        backgroundColor: varAlpha(palette.grey["500Channel"], "48%"),
      };
    }),
    sizeSmall: memoTheme(() => ({
      [`& .${switchClasses.switchBase}.${switchClasses.checked}`]: {
        transform: "translateX(10px)",
      },

      [`& .${switchClasses.thumb}`]: {
        width: 10,
        height: 10,
      },

      [`& .${switchClasses.track}`]: {
        height: 16,
        borderRadius: 8,
      },
    })),
  },
};

declare module "@mui/material/Switch" {
  interface SwitchPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface SwitchClasses extends ComponentColorClasses<true> {}
}
