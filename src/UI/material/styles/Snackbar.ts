"use client";

import * as React from "react";
import { CSSInterpolation } from "@/UI/styles/styled";
import { CSSProperties, Theme } from "@/UI/styles/theme";
import { snackbarClasses, SnackbarClassKey } from "../Snackbar";
import { pxToRem } from "@/UI/utils/font";
import capitalize from "@/UI/utils/capitalize";
import componentVariantStyles from "@/UI/styles/componentVariantStyles";
import { varAlpha } from "@/UI/styles/colorManipulator";

export const snackbarToastColors = [
  "success",
  "info",
  "warning",
  "error",
] as const;

export function snackbarColorStyles(theme: Theme): CSSProperties {
  let snackbarColorsStyles = {};

  snackbarToastColors
    .map((color) => ({
      [`& .${snackbarClasses.toast}.${snackbarClasses[`toast${capitalize(color)}` as SnackbarClassKey]} .${snackbarClasses.icon}`]:
        componentVariantStyles(color, "text", { disableMouseHover: true })(
          theme,
          {
            omitBackgroundProperty: true,
          },
        ),
    }))
    .forEach((element) => {
      snackbarColorsStyles = { ...snackbarColorsStyles, ...element };
    });

  return snackbarColorsStyles;
}

export function snackbarRootStyles(theme: Theme): CSSInterpolation {
  const resolvedTheme = theme.vars || theme;

  return {
    [`& .${snackbarClasses.toast}`]: {
      gap: 12,
      minHeight: 52,
      borderRadius: 12,
      width: "100%",
      display: "flex",
      alignItems: "center",
      padding: `calc(0.5 * ${resolvedTheme.spacing}) ${resolvedTheme.spacing} calc(0.5 * ${resolvedTheme.spacing}) calc(0.5 * ${resolvedTheme.spacing})`,
      boxShadow: resolvedTheme.customShadows.z8,
      backgroundColor: resolvedTheme.palette.background.paper,

      "&:not([data-type])": {
        padding: `${resolvedTheme.spacing} ${resolvedTheme.spacing} ${resolvedTheme.spacing} calc(1.5 * ${resolvedTheme.spacing})`,
        color: resolvedTheme.palette.background.paper,
        backgroundColor: resolvedTheme.palette.text.primary,
      },
      [`&:has([data-close-button="true"]) .${snackbarClasses.content}`]: {
        paddingRight: 24,
      },
    },

    /** for content & title & description */
    [`& .${snackbarClasses.content}`]: {
      gap: 2,
      display: "flex",
      flex: "1 1 auto",
      flexDirection: "column",
    },

    [`& .${snackbarClasses.title}`]: {
      lineHeight: 1.53846,
      fontSize: pxToRem(13),
      fontWeight: theme.typography.fontWeightMedium,
    },

    [`& .${snackbarClasses.description}`]: {
      opacity: 0.64,
      lineHeight: 1.38462,
      fontSize: pxToRem(13),
    },

    ...snackbarColorStyles(theme),

    /** for buttons */

    [`& .${snackbarClasses.actionButton}, .${snackbarClasses.closeButton}`]: {
      color: "inherit",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "transparent",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: "color-mix(in srgb, currentColor 16%, transparent)",
      borderImage: "initial",
      transition: theme.transitions.create(
        ["background-color", "border-color"],
        { duration: theme.transitions.duration.standard },
      ),

      "&:hover": {
        borderColor: "color-mix(in srgb, currentColor 24%, transparent)",
        backgroundColor: "color-mix(in srgb, currentColor 8%, transparent)",
      },
    },

    [`& .${snackbarClasses.actionButton}`]: {
      borderRadius: 6,
      lineHeight: 1.38462,
      padding: "2px 8px",
      fontSize: pxToRem(13),
      fontWeight: theme.typography.fontWeightSemiBold,
    },

    [`& .${snackbarClasses.closeButton}`]: {
      top: 0,
      right: 0,
      width: 20,
      height: 20,
      padding: 0,
      borderRadius: "50%",
      position: "absolute",
      transform: "translate(-6px, 6px)",

      "& > svg": {
        width: 14,
        height: 14,
        opacity: 0.8,
      },
    },

    /** for icon & loading */
    [`& .${snackbarClasses.icon}`]: {
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      alignSelf: "flex-start",
      justifyContent: "center",

      [`&:not(.${snackbarClasses.unset})`]: {
        width: 48,
        height: 48,
        borderRadius: "inherit",
        backgroundColor: "color-mix(in srgb, currentColor 8%, transparent)",

        [`& .${snackbarClasses.loader}`]: {
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "none",
          transform: "none",
          overflow: "hidden",
          alignItems: "center",
          position: "relative",
          borderRadius: "inherit",
          justifyContent: "center",
          background: resolvedTheme.palette.background.neutral,

          "&[data-visible=true]": {
            display: "inline-flex",
          },

          [`& .${snackbarClasses.loadingIcon}`]: {
            zIndex: 9,
            width: 24,
            height: 24,
            borderRadius: "50%",
            background: `conic-gradient(transparent, ${varAlpha(resolvedTheme.palette.text.disabledChannel, "64%")})`,
            animation:
              "3s linear 0s infinite normal none running snackbar-loading-rotate",

            "@keyframes snackbar-loading-rotate": {
              "100%": {
                transform: "rotate(1turn)",
              },
            },
          },
        },
      },
    },
  };
}

export function snackbarToastElementStyles(): React.CSSProperties {
  return {
    "--z-index": "2px",

    "[dataSonnerToast][dataMounted=true][dataExpanded=true]": {
      "--y": "translateY(calc(var(--left) * var(--offset)))",
      height: "var(--initial-height)",
    },
  } as React.CSSProperties;
}
