"use client";

import { pxToRem } from "@/UI/utils/font";
import createComponentVariantStyles from "../../createComponentVariantStyles";
import { CSSProperties } from "../../theme";
import { FabOwnProps } from "@mui/material/Fab";

export const fabExtendedVariantSizes: Record<
  "small" | "medium" | "large",
  number
> = {
  small: 36,
  medium: 40,
  large: 48,
};

export const fabCircularVariantSizes: Record<
  "small" | "medium" | "large",
  number
> = {
  small: 40,
  medium: 48,
  large: 56,
};

export function fabVariantAndSizeStyles(
  variant: FabOwnProps["variant"],
  size: FabOwnProps["size"] = "medium",
): CSSProperties {
  const fabSize = fabExtendedVariantSizes[size as "small" | "medium" | "large"];

  const circularStyles: CSSProperties = {
    width: `${fabCircularVariantSizes[size]}px`,
    height: `${fabCircularVariantSizes[size]}px`,
  };
  const extendedStyles: CSSProperties = {
    minWidth: `${fabSize}px`,
    minHeight: `${fabSize}px`,
    borderRadius: `calc(${fabSize}px / 2)`,
    gap: "8px",
  };

  switch (size) {
    case "small":
      return {
        fontSize: pxToRem(13),
        ...(variant === "circular"
          ? circularStyles
          : {
              padding: "4px 8px",
              ...extendedStyles,
            }),
      };
    case "medium":
      return {
        fontSize: pxToRem(14),
        ...(variant === "circular"
          ? circularStyles
          : {
              padding: "6px 12px",
              ...extendedStyles,
            }),
      };
    case "large":
      return {
        fontSize: pxToRem(15),
        ...(variant === "circular"
          ? circularStyles
          : {
              padding: "8px 16px",
              ...extendedStyles,
            }),
      };
  }
}

export const fabColorAndVariantStyles = createComponentVariantStyles({
  filled: {
    useBoxShadow: true,
    backgroundColorOnHover: "dark",
  },
  outlined: {
    useOutlinedBoxShadowOnHover: true,
  },
  soft: {
    backgroundColorOnHover: "soft",
  },
  waterSoft: {
    backgroundColorOnHover: "light",
  },
  inverted: {
    backgroundColorOnHover: "inverted",
  },
});
