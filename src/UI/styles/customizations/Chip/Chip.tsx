"use client";

import {
  createVariantAndColorPaletteFilterWithStyles,
  memoTheme,
} from "@/UI/material/utils";
import { Components } from "../../components";
import {
  Theme,
  ComponentColorKey,
  ComponentVariantKey,
  ComponentColorClasses,
  ComponentVariantClasses,
  setComponentColorClasses,
  setComponentVariantClasses,
} from "../../theme";
import {
  chipClasses,
  ChipOwnProps,
  getChipUtilityClass,
} from "@mui/material/Chip";
import { pxToRem } from "@/UI/utils/font";
import {
  chipAvatarStyles,
  chipColorAndVariantStyles,
  chipDeleteIconStyles,
} from "./styles";
import { buttonDisabledVariants } from "../Button";
import { CloseCircle } from "@/UI/icons/minimal";

setComponentColorClasses(chipClasses, getChipUtilityClass);
setComponentVariantClasses(chipClasses, getChipUtilityClass, true);

export const muiChipCustomization: Components<Theme>["MuiChip"] = {
  defaultProps: {
    color: "standard",
    deleteIcon: <CloseCircle />,
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;
      const variantStyles = createVariantAndColorPaletteFilterWithStyles(
        theme,
        chipColorAndVariantStyles,
        (variant) => ({
          variantStyleFnParams: (props: ChipOwnProps) => ({
            clickable: props.clickable,
          }),
          styles: (color) => ({
            [`& .${chipClasses.avatar}`]: chipAvatarStyles(theme, color),
            [`& .${chipClasses.deleteIcon}`]: chipDeleteIconStyles(
              theme,
              variant,
              color,
            ),
          }),
        }),
      );

      return {
        lineHeight: 2,
        backgroundColor: "transparent",
        fontSize: pxToRem(13.5),
        fontWeight: theme.typography.fontWeightSemiBold,
        borderRadius: `calc(${(theme.vars || theme).shape.borderRadius} + 2px)`,

        "&:active": {
          boxShadow: "none",
        },

        [`&.${chipClasses.disabled}`]: {
          opacity: 1,
          color: palette.action.disabled,
          backgroundColor: palette.action.disabledBackground,
          boxShadow: "none",

          [`& .${chipClasses.avatar}`]: {
            color: palette.action.disabled,
            backgroundColor: palette.action.disabledBackground,
          },
        },

        variants: [
          ...variantStyles,
          ...buttonDisabledVariants(theme, chipClasses, "variant", true),
        ],
      };
    }),
  },
};

declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface ChipPropsVariantOverrides
    extends Record<ComponentVariantKey, true> {}
  interface ChipClasses
    extends ComponentColorClasses,
      ComponentVariantClasses<true> {}
}
