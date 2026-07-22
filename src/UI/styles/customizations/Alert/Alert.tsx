"use client";

import { Components } from "@/UI/styles/components";
import { pxToRem } from "@/UI/utils/font";
import { memoTheme } from "@/UI/material/utils";
import { alertClasses, AlertProps } from "@mui/material/Alert";
import { varAlpha } from "@/UI/styles/colorManipulator";
import {
  InfoCircle,
  CheckCircle,
  DangerTriangle,
  Danger,
} from "@/UI/icons/minimal";
import { Theme } from "../../theme";

export const alertColors: AlertProps["color"][] = [
  "success",
  "info",
  "warning",
  "error",
] as const;
export const alertVariants: AlertProps["variant"][] = [
  "standard",
  "filled",
  "outlined",
] as const;

const lightModeStyles = (
  palette: Theme["palette"],
  color: AlertProps["color"] = "success",
) => ({
  standard: {
    color: palette[color].darker,
    backgroundColor: palette[color].lighter,
    svgColor: palette[color].main,
  },
  filled: {
    color: palette[color].contrastText,
    backgroundColor: palette[color].main,
    svgColor: palette[color].contrastText,
  },
  outlined: {
    color: palette[color].dark,
    backgroundColor: varAlpha(
      palette[color].mainChannel,
      palette.action.hoverOpacity,
    ),
    svgColor: palette[color].main,
  },
});

const darkModeStyles = (
  palette: Theme["palette"],
  color: AlertProps["color"] = "success",
) => ({
  standard: {
    color: palette[color].lighter,
    backgroundColor: palette[color].darker,
    svgColor: palette[color].light,
  },
  filled: {
    color: palette[color].contrastText,
    backgroundColor: palette[color].dark,
    svgColor: palette[color].contrastText,
  },
  outlined: {
    color: palette[color].light,
    backgroundColor: varAlpha(
      palette[color].mainChannel,
      palette.action.hoverOpacity,
    ),
    svgColor: palette[color].light,
  },
});

/** ---------------------- */
export const muiAlertCustomization: Components<Theme>["MuiAlert"] = {
  defaultProps: {
    iconMapping: {
      success: <CheckCircle />,
      info: <InfoCircle />,
      warning: <DangerTriangle />,
      error: <Danger />,
    },
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        padding: "8px 16px",
        boxShadow: "none",
        fontWeight: theme.typography.fontWeightBold,
        fontSize: pxToRem(14.5),
        borderRadius: (theme.vars || theme).shape.borderRadius,

        variants: [
          ...alertVariants.flatMap((variant = "standard") => {
            return alertColors.map((color = "info") => {
              const styleForLightMode = lightModeStyles(palette, color);
              const styleForDarkMode = darkModeStyles(palette, color);

              return {
                props: {
                  colorSeverity: color,
                  variant,
                },
                style: {
                  backgroundColor: styleForLightMode[variant].backgroundColor,
                  color: styleForLightMode[variant].color,
                  ...(variant === "outlined"
                    ? {
                        border: `2px solid ${varAlpha(
                          palette[color].mainChannel,
                          palette.action.hoverOpacity,
                        )}`,
                      }
                    : {}),
                  [`& .${alertClasses.icon}`]: {
                    color: styleForLightMode[variant].svgColor,
                  },

                  ...theme.applyStyles("dark", {
                    backgroundColor: styleForDarkMode[variant].backgroundColor,
                    color: styleForDarkMode[variant].color,
                    ...(variant === "outlined"
                      ? {
                          border: `1px solid ${varAlpha(
                            palette[color].mainChannel,
                            palette.action.hoverOpacity,
                          )}`,
                        }
                      : {}),

                    [`& .${alertClasses.icon}`]: {
                      color: styleForDarkMode[variant].svgColor,
                    },
                  }),
                },
              };
            });
          }),
        ],
      };
    }),
    message: ({ theme }) => ({
      fontWeight: theme.typography.fontWeightMedium,
    }),
  },
};
