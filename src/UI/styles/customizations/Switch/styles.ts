"use client";

import { switchClasses, SwitchProps } from "@mui/material/Switch";
import { CSSProperties, Theme } from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";

export function switchBaseStyles(
  theme: Theme,
  color: SwitchProps["color"],
): CSSProperties {
  const palette = (theme.vars || theme).palette;
  const trackCheckedStyles = componentVariantStyles(color, "text", {
    disableMouseHover: true,
  })(theme);

  return {
    top: "auto",
    left: 6,

    [`&.${switchClasses.checked}`]: {
      transform: "translateX(14px)",
    },

    [`&.${switchClasses.checked}+.${switchClasses.track}`]: {
      opacity: 1,
      backgroundColor:
        color === "default" ? palette.grey[500] : trackCheckedStyles.color,
    },

    [`&.${switchClasses.disabled}+.${switchClasses.track}`]: {
      pointerEvents: "none",
      opacity: palette.action.disabledOpacity,
    },

    ...((color === "standard" || color === "default") &&
      theme.applyStyles("dark", {
        [`&.${switchClasses.checked} .${switchClasses.thumb}`]: {
          color: palette.grey[800],
        },
      })),
  } as CSSProperties;
}
