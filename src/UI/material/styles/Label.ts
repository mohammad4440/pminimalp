"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import { pxToRem } from "@/UI/utils/font";
import createComponentVariantStyles from "@/UI/styles/createComponentVariantStyles";
import { createVariantAndColorPaletteFilterWithStyles } from "@/UI/material/utils";

export const labelColorAndVariantStyles = createComponentVariantStyles<{
  data: string;
}>("initial");

export function labelRootStyles(theme: Theme): CSSInterpolation {
  const spacing = (theme.vars || theme).spacing;
  const variantStyles = createVariantAndColorPaletteFilterWithStyles(
    theme,
    labelColorAndVariantStyles,
  );

  return {
    minWidth: 24,
    height: 24,
    flexShrink: 0,
    lineHeight: 1.5,
    cursor: "default",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
    gap: `calc(0.75 * ${spacing})`,
    padding: `0px calc(0.75 * ${spacing})`,
    borderRadius: "6px",
    boxShadow: "none",
    fontSize: pxToRem(12),
    fontWeight: theme.typography.fontWeightBold,
    fontFamily: theme.typography.fontFamily,
    transition: theme.transitions.create(
      ["background-color", "box-shadow", "border-color", "color"],
      {
        duration: theme.transitions.duration.short,
      },
    ),

    variants: [
      {
        props: {
          size: "large",
        },
        style: {
          minWidth: 26,
          height: 26,
          fontSize: pxToRem(13),
        },
      },
      ...variantStyles,
    ],
  };
}

export function labelIconStyles(): CSSInterpolation {
  return {
    display: "inline-flex",

    "& svg": {
      fontSize: pxToRem(16),
    },

    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    variants: [
      {
        props: {
          size: "large",
        },
        style: {
          "& svg": {
            fontSize: pxToRem(18),
          },
        },
      },
      {
        props: {
          position: "start",
        },
        style: {
          marginLeft: "-1px",
          marginRight: "-2px",
        },
      },
      {
        props: {
          position: "end",
        },
        style: {
          marginRight: "-1px",
          marginLeft: "-2px",
        },
      },
    ],
  };
}
