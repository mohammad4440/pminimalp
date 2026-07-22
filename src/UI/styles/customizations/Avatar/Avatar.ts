"use client";

import {
  createVariantAndColorPaletteFilterWithStyles,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, ComponentVariantKey, Theme } from "../../theme";
import { AvatarOwnProps } from "@mui/material/Avatar";
import createComponentVariantStyles from "../../createComponentVariantStyles";
import { pxToRem } from "@/UI/utils/font";

export const avatarColorAndVariantStyles =
  createComponentVariantStyles("initial");

export const muiAvatarCustomization: Components<Theme>["MuiAvatar"] = {
  defaultProps: {
    color: "standard",
    "data-variant": "filled",
    size: 34,
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const variantStyles = createVariantAndColorPaletteFilterWithStyles(
        theme,
        avatarColorAndVariantStyles,
        { variantPropName: "data-variant" },
      );

      return {
        lineHeight: 2,
        fontFamily: theme.typography.fontFamily,
        fontWeight: theme.typography.fontWeightMedium,
        fontSize: pxToRem(18),

        variants: [
          {
            props: ({ size }: AvatarOwnProps) => size,
            style: ({ size }: AvatarOwnProps) => ({
              width: size,
              height: size,
            }),
          },
          ...variantStyles,
        ],
      };
    }),
  },
};

export interface AvatarPropsVariantStyleOverrides {}
export interface AvatarPropsColorOverrides {}
declare module "@mui/material/Avatar" {
  interface AvatarOwnProps {
    /**
     * Defines the color of the Avatar.
     * @default "standard"
     */
    color?: OverridableStringUnion<
      ComponentColorKey,
      AvatarPropsColorOverrides
    >;
    /**
     * The variant style to use.
     * @default "filled"
     */
    "data-variant"?: OverridableStringUnion<
      ComponentVariantKey,
      AvatarPropsVariantStyleOverrides
    >;
    /**
     * Defines the img size of the Avatar.
     * @default 40
     */
    size?: number;
  }
}
