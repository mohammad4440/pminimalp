"use client";

import {
  createVariantAndColorPaletteFilterWithStyles,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, ComponentVariantKey, Theme } from "../../theme";
import { BadgeProps } from "@mui/material/Badge";
import { badgeColorAndVariantStyles, badgeStatusStyles } from "./styles";

export const badgeStatus: BadgeProps["status"][] = [
  "always",
  "online",
  "busy",
  "offline",
];

export const muiBadgeCustomization: Components<Theme>["MuiBadge"] = {
  defaultProps: {
    "data-variant": "filled",
  },
  styleOverrides: {
    badge: memoTheme(({ theme }) => {
      const variantStyles = createVariantAndColorPaletteFilterWithStyles(
        theme,
        badgeColorAndVariantStyles,
        {
          variantPropName: "data-variant",
        },
      );

      return {
        transition: theme.transitions.create("transform", {
          duration: theme.transitions.duration.enteringScreen,
        }),
        fontWeight: theme.typography.fontWeightBold,

        variants: [
          ...variantStyles,
          ...badgeStatus.map((status) => ({
            props: {
              status,
              variant: "dot",
            },
            style: badgeStatusStyles(theme, status),
          })),
        ],
      };
    }),
  },
};

export interface BadgePropsVariantStyleOverrides {}
export interface BadgePropsStatusOverrides {}

declare module "@mui/material/Badge" {
  interface BadgePropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface BadgeOwnProps {
    /**
     * Defines the custom status of Badge.
     *
     * Note: Before using the `status` prop, the variant must be set to `dot`.
     */
    status?: OverridableStringUnion<
      "always" | "online" | "busy" | "offline",
      BadgePropsStatusOverrides
    >;
    /**
     * The variant style to use.
     * @default 'filled'
     */
    "data-variant"?: OverridableStringUnion<
      ComponentVariantKey,
      BadgePropsVariantStyleOverrides
    >;
  }
}
