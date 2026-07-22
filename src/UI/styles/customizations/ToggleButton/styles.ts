"use client";

import { toggleButtonClasses } from "@mui/material/ToggleButton";
import { CSSProperties, Theme } from "../../theme";
import { varAlpha } from "../../colorManipulator";

export const toggleButtonCssVars = {
  padding: "var(--padding)",
  size: "var(--size)",
};

type ToggleButtonSize = Record<"small" | "medium" | "large", number>;
export const toggleButtonPadding: ToggleButtonSize = {
  small: 7,
  medium: 11,
  large: 15,
};
export const toggleButtonSize: ToggleButtonSize = {
  small: 40,
  medium: 48,
  large: 56,
};
export const toggleButtonFontSize: ToggleButtonSize = {
  small: 13,
  medium: 14,
  large: 15,
};

export function toggleButtonDisabledStyles(theme: Theme): CSSProperties {
  const palette = (theme.vars || theme).palette;

  return {
    "&:disabled": {
      color: palette.grey[500],
      cursor: "default",
      pointerEvents: "none",
      borderColor: palette.grey[300],

      ...theme.applyStyles("dark", {
        borderColor: palette.grey[700],
      }),

      [`&.${toggleButtonClasses.selected}`]: {
        backgroundColor: varAlpha(palette.grey["300Channel"], 0.8),
        ...theme.applyStyles("dark", {
          backgroundColor: varAlpha(palette.grey["700Channel"], 0.8),
        }),
      },
    },
  };
}
