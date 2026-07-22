"use client";

import { createSimplePaletteValueFilter } from "@/UI/material/utils";
import { CSSInterpolation, StandardCSSProperties } from "../../styled";
import { Theme } from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";
import { varAlpha } from "../../colorManipulator";
import { pxToRem } from "@/UI/utils/font";
import { sliderClasses, SliderOwnerState } from "@mui/material/Slider";

const sliderSizeVariantStyles = (
  smallSizeStyles: StandardCSSProperties,
  largeSizeStyles: StandardCSSProperties,
) => [
  {
    props: {
      size: "small",
    },
    style: smallSizeStyles,
  },
  {
    props: {
      size: "medium",
    },
    style: largeSizeStyles,
  },
];

export function sliderRootStyles(theme: Theme): CSSInterpolation {
  return {
    variants: [
      {
        props: {
          orientation: "vertical",
        },
        style: {
          padding: "0 13px",
        },
      },
      {
        props: {
          orientation: "horizontal",
        },
        style: {
          padding: "13px 0",
        },
      },
      {
        props: {
          size: "small",
          orientation: "horizontal",
        },
        style: { height: "2px" },
      },
      {
        props: {
          size: "medium",
          orientation: "horizontal",
        },
        style: { height: "4px" },
      },
      {
        props: {
          size: "small",
          orientation: "vertical",
        },
        style: { width: "2px" },
      },
      {
        props: {
          size: "medium",
          orientation: "vertical",
        },
        style: { width: "4px" },
      },
      ...[
        ...Object.entries(theme.palette).filter(
          createSimplePaletteValueFilter() as () => boolean,
        ),
        ["default"],
        ["standard"],
      ].map(([color]) => ({
        props: { color },
        style: componentVariantStyles(color, "text", {
          disableMouseHover: true,
        })(theme, { omitBackgroundProperty: true }),
      })),
    ],
  };
}

const sliderPropsVariantStyles = (valueSmall: number, valueMedium: number) => [
  {
    props: {
      size: "small",
      orientation: "horizontal",
    },
    style: { height: valueSmall },
  },
  {
    props: {
      size: "medium",
      orientation: "horizontal",
    },
    style: { height: valueMedium },
  },
  {
    props: {
      size: "small",
      orientation: "vertical",
    },
    style: { width: valueSmall },
  },
  {
    props: {
      size: "medium",
      orientation: "vertical",
    },
    style: { width: valueMedium },
  },
];

export function sliderMarkRootStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    width: "1px",

    "&[data-index='0']": {
      display: "none",
    },

    variants: [
      {
        props: {
          orientation: "vertical",
        },
        style: {
          height: "1px",
        },
      },
      {
        props: {
          markActive: true,
        },
        style: {
          backgroundColor: varAlpha(palette.common.whiteChannel, "64%"),
        },
      },
      {
        props: {
          markActive: true,
          color: "default",
        },
        style: {
          backgroundColor: varAlpha(palette.common.whiteChannel, "64%"),
          ...theme.applyStyles("dark", {
            backgroundColor: palette.common.black,
          }),
        },
      },
      {
        props: {
          markActive: true,
          color: "standard",
        },
        style: {
          backgroundColor: varAlpha(palette.common.whiteChannel, "64%"),
          ...theme.applyStyles("dark", {
            backgroundColor: palette.common.black,
          }),
        },
      },
      {
        props: {
          markActive: false,
        },
        style: {
          backgroundColor: varAlpha(palette.grey["500Channel"], "48%"),
        },
      },
      {
        props: (
          props: Required<SliderOwnerState> & { "data-index": number },
        ) =>
          Array.isArray(props.marks)
            ? props["data-index"] === props.marks.length - 1
            : props["data-index"] === props.max / (props.step as number),
        style: {
          display: "none",
        },
      },
      ...sliderPropsVariantStyles(4, 6),
    ],
  };
}

export function sliderMarkLabelRootStyles(theme: Theme): CSSInterpolation {
  return {
    lineHeight: (22 / 14).toFixed(5),
    letterSpacing: "initial",
    color: (theme.vars || theme).palette.text.disabled,
    fontSize: pxToRem(13),
    fontFamily: theme.typography.fontFamily,
  };
}

export function sliderTrackRootStyles(): CSSInterpolation {
  return {
    borderRadius: "inherit",

    variants: [
      ...sliderPropsVariantStyles(6, 10),
      {
        props: {
          size: "small",
        },
        style: {
          borderWidth: "initial",
          borderStyle: "none",
          borderColor: "initial",
          borderImage: "initial",
        },
      },
      {
        props: {
          size: "medium",
        },
        style: {
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "currentColor",
          borderImage: "initial",
        },
      },
    ],
  };
}

export function sliderThumbRootStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;
  const softBgOpacity = (theme.vars || theme).opacity["soft-bg"];

  return {
    boxShadow: theme.vars.customShadows.z1,
    color: palette.common.white,
    border: `1px solid ${varAlpha(palette.grey["500Channel"], "8%")}`,

    "&::before": {
      opacity: 0.4,
      boxShadow: "none",
      width: "calc(100% - 4px)",
      height: "calc(100% - 4px)",
      backgroundImage: `linear-gradient(180deg, ${palette.grey[500]}, transparent)`,
    },

    variants: [
      ...sliderSizeVariantStyles(
        {
          width: 16,
          height: 16,
        },
        {
          width: 20,
          height: 20,
        },
      ),
      ...[
        ...Object.entries(theme.palette).filter(
          createSimplePaletteValueFilter() as () => boolean,
        ),
        ["default"],
        ["standard"],
      ].map(([color]) => ({
        props: { color },
        style:
          color === "default"
            ? {
                [`&:hover, &.${sliderClasses.focusVisible}`]: {
                  boxShadow: `0px 0px 0px 8px ${varAlpha(palette.grey["500Channel"], softBgOpacity)}`,
                },
                [`&.${sliderClasses.active}`]: {
                  boxShadow: `0px 0px 0px 14px ${varAlpha(palette.grey["500Channel"], softBgOpacity)}`,
                },
              }
            : color === "standard"
              ? {
                  [`&:hover, &.${sliderClasses.focusVisible}`]: {
                    boxShadow: `0px 0px 0px 8px ${varAlpha(palette.grey["600Channel"], softBgOpacity)}`,
                  },
                  [`&.${sliderClasses.active}`]: {
                    boxShadow: `0px 0px 0px 14px ${varAlpha(palette.grey["600Channel"], softBgOpacity)}`,
                  },
                }
              : {
                  [`&:hover, &.${sliderClasses.focusVisible}`]: {
                    boxShadow: `0px 0px 0px 8px ${varAlpha(palette[color as "primary"].mainChannel, softBgOpacity)}`,
                  },
                  [`&.${sliderClasses.active}`]: {
                    boxShadow: `0px 0px 0px 14px ${varAlpha(palette[color as "primary"].mainChannel, softBgOpacity)}`,
                  },
                },
      })),
    ],
  };
}

export function sliderValueLabelRootStyles(theme: Theme): CSSInterpolation {
  return {
    letterSpacing: "initial",
    lineHeight: (22 / 14).toFixed(5),
    fontWeight: theme.typography.fontWeightMedium,
    fontFamily: theme.typography.fontFamily,

    ...componentVariantStyles("standard", "filled", {
      disableMouseHover: true,
      sx: (theme) => ({
        borderRadius: (theme.vars || theme).shape.borderRadius,
      }),
    })(theme),

    variants: sliderSizeVariantStyles(
      {
        padding: `${pxToRem(4)} ${pxToRem(8)}`,
        fontSize: pxToRem(12),
      },
      {
        padding: `${pxToRem(4)} ${pxToRem(12)}`,
        fontSize: pxToRem(14),
      },
    ),
  } as CSSInterpolation;
}

export function sliderRailRootStyles(theme: Theme): CSSInterpolation {
  return {
    opacity: 0.12,
    backgroundColor: (theme.vars || theme).palette.grey[500],

    variants: sliderPropsVariantStyles(6, 10),
  };
}
