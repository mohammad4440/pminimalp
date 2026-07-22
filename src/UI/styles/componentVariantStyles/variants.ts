"use client";

import { varAlpha } from "@/UI/styles/colorManipulator";
import { ComponentVariantStyleOptions } from "./componentVariantStyles";
import { ComponentColorKey, CSSProperties, Theme } from "../theme";
import { StandardCSSProperties, SxProps } from "../styled";

export const variantText = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
  cssProperty: keyof CSSProperties = "color",
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;

  switch (color) {
    case "default":
      return {
        [cssProperty]: palette.text.secondary,
      };
    case "standard":
      return {
        [cssProperty]: palette.text.primary,
      };

    default:
      return {
        [cssProperty]: palette[color as "primary"].main,
      };
  }
};

export const variantFilled = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;

  switch (color) {
    case "default":
      return {
        color: palette.grey[800],
        backgroundColor: palette.grey[300],
      };
    case "standard":
      return {
        color: palette.common.white,
        backgroundColor: palette.grey[800],

        ...theme.applyStyles("dark", {
          color: palette.grey[800],
          backgroundColor: palette.common.white,
        }),
      };
    default:
      return {
        color: palette[color as "primary"].contrastText,
        backgroundColor: palette[color as "primary"].main,
      };
  }
};

export const variantOutlined = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
  disableBorder: boolean = false,
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;

  const borderColor =
    color === "default"
      ? {
          borderColor: varAlpha(palette.grey["500Channel"], "20%"),
        }
      : color === "standard"
        ? {
            borderColor: palette.shared.buttonOutlined,
          }
        : {
            borderColor: `color-mix(in srgb, currentColor calc(${palette.action.disabledOpacity} * 100%), transparent)`,
          };

  return {
    ...(!disableBorder && {
      border: "1px solid",
    }),
    ...borderColor,
    ...variantText(theme, color),
  };
};

export const variantSoft = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;
  const softBg = (theme.vars || theme).opacity["soft-bg"];
  const softCommBg = (theme.vars || theme).opacity["soft-commonBg"];

  switch (color) {
    case "default":
      return {
        color: palette.grey[600],
        backgroundColor: varAlpha(
          palette.grey["600Channel"],
          `calc(${softCommBg} * 100%)`,
        ),

        ...theme.applyStyles("dark", {
          color: palette.grey[400],
        }),
      };
    case "standard":
      return {
        color: palette.grey[900],
        backgroundColor: varAlpha(
          palette.grey["500Channel"],
          `calc(${softCommBg} * 100%)`,
        ),

        ...theme.applyStyles("dark", {
          color: palette.common.white,
        }),
      };
    default:
      return {
        color: palette[color as "primary"].dark,
        backgroundColor: varAlpha(
          palette[color as "primary"].mainChannel,
          `calc(${softBg} * 100%)`,
        ),

        ...theme.applyStyles("dark", {
          color: palette[color as "primary"].light,
        }),
      };
  }
};

export const variantWaterSoft = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;

  switch (color) {
    case "default":
      return {
        color: palette.text.secondary,
        backgroundColor: varAlpha(
          palette.grey["600Channel"],
          palette.action.hoverOpacity,
        ),

        ...theme.applyStyles("dark", {
          color: palette.grey[400],
        }),
      };
    case "standard":
      return {
        color: palette.text.primary,
        backgroundColor: varAlpha(
          palette.grey["500Channel"],
          palette.action.hoverOpacity,
        ),
      };
    default:
      return {
        color: palette[color as "primary"].main,
        backgroundColor: varAlpha(
          palette[color as "primary"].mainChannel,
          palette.action.hoverOpacity,
        ),

        ...theme.applyStyles("dark", {
          color: palette[color as "primary"].light,
        }),
      };
  }
};

export const variantInverted = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
): StandardCSSProperties => {
  const palette = (theme.vars || theme).palette;

  switch (color) {
    case "default":
      return {
        color: palette.grey[700],
        backgroundColor: varAlpha(palette.grey["500Channel"], "20%"),

        ...theme.applyStyles("dark", {
          color: palette.grey[300],
        }),
      };
    case "standard":
      return {
        color: palette.text.primary,
        backgroundColor: varAlpha(palette.grey["500Channel"], "32%"),
      };
    default:
      return {
        color: palette[color as "primary"].darker,
        backgroundColor: palette[color as "primary"].lighter,

        ...theme.applyStyles("dark", {
          color: palette[color as "primary"].lighter,
          backgroundColor: palette[color as "primary"].darker,
        }),
      };
  }
};

/**
 * variantBackgroundColor
 */
export const variantBackgroundColor = <Color>(
  theme: Theme,
  color: Color | ComponentColorKey,
  backgroundColor: ComponentVariantStyleOptions["backgroundColor"] = "none",
): SxProps<Theme> => {
  const palette = (theme.vars || theme).palette;
  const softHoverBg = theme.vars.opacity["soft-hoverBg"];
  const softCommonHoverBg = theme.vars.opacity["soft-commonHoverBg"];

  switch (backgroundColor) {
    case "lighter":
      return {
        backgroundColor:
          color === "default"
            ? varAlpha(palette.grey["500Channel"], palette.action.hoverOpacity)
            : color === "standard"
              ? varAlpha(
                  palette.grey["600Channel"],
                  palette.action.hoverOpacity,
                )
              : varAlpha(
                  palette[color as "primary"].mainChannel,
                  palette.action.hoverOpacity,
                ),

        ...((color === "default" || color === "standard") &&
          theme.applyStyles("dark", {
            backgroundColor:
              color === "default"
                ? varAlpha(
                    palette.grey["400Channel"],
                    palette.action.hoverOpacity,
                  )
                : varAlpha(
                    palette.grey["300Channel"],
                    palette.action.hoverOpacity,
                  ),
          })),
      };

    case "light":
      return {
        backgroundColor:
          color === "default"
            ? varAlpha(palette.grey["600Channel"], 0.15)
            : color === "standard"
              ? varAlpha(palette.grey["500Channel"], 0.15)
              : varAlpha(palette[color as "primary"].mainChannel, 0.15),
      };

    case "main":
      return variantFilled(theme, color);

    case "dark":
      return {
        color:
          color === "default"
            ? palette.grey[800]
            : color === "standard"
              ? palette.grey[50]
              : palette[color as "primary"].contrastText,

        backgroundColor:
          color === "default"
            ? palette.grey[400]
            : color === "standard"
              ? palette.grey[700]
              : palette[color as "primary"].dark,

        ...(color === "standard" &&
          theme.applyStyles("dark", {
            color: palette.grey[800],
            backgroundColor: palette.grey[400],
          })),
      };

    case "soft":
      return {
        backgroundColor:
          color === "default"
            ? varAlpha(palette.grey["800Channel"], softCommonHoverBg)
            : color === "standard"
              ? varAlpha(palette.grey["900Channel"], softCommonHoverBg)
              : varAlpha(palette[color as "primary"].mainChannel, softHoverBg),

        ...((color === "default" || color === "standard") &&
          theme.applyStyles("dark", {
            backgroundColor:
              color === "default" ? palette.grey[700] : palette.grey[700],
          })),
      };

    case "inverted":
      return {
        backgroundColor:
          color === "default"
            ? palette.grey[400]
            : color === "standard"
              ? palette.grey[400]
              : varAlpha(
                  palette[color as "primary"].mainChannel,
                  palette.action.disabledOpacity,
                ),

        ...((color === "default" || color === "standard") &&
          theme.applyStyles("dark", {
            backgroundColor:
              color === "default"
                ? palette.grey[600]
                : color === "standard"
                  ? palette.grey[600]
                  : undefined,
          })),
      };

    default:
      return {};
  }
};
