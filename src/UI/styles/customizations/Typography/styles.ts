"use client";

import { pxToRem } from "@/UI/utils/font";
import { TypographyVariantsOptions } from "../../createTypography";
import { Breakpoint, minimalFonts } from "../../theme";
import { createTheme as createDefaultTheme } from "@mui/material/styles";

export type ResponsiveFontSizesInput = Partial<Record<Breakpoint, number>>;
export type ResponsiveFontSizesResult = Record<string, { fontSize: string }>;

/**
 * Use to define the responsive font-sizes for component.
 *
 * @param inputObject - The responsive fontSizes input object.
 * @returns - responsive fontSizes result
 */
export function responsiveFontSizes(
  inputObject: ResponsiveFontSizesInput,
): ResponsiveFontSizesResult {
  const defaultMuiTheme = createDefaultTheme();
  const breakpoints: Breakpoint[] = defaultMuiTheme.breakpoints.keys;

  return breakpoints.reduce((acc, breakpoint) => {
    const value = inputObject[breakpoint];

    if (value !== undefined && value >= 0) {
      acc[defaultMuiTheme.breakpoints.up(breakpoint)] = {
        fontSize: pxToRem(value),
      };
    }

    return acc;
  }, {} as ResponsiveFontSizesResult);
}

export type TypographyOptions = TypographyVariantsOptions & {
  fontSecondaryFamily: React.CSSProperties["fontFamily"];
  fontWeightSemiBold: React.CSSProperties["fontWeight"];
};

declare module "@mui/material/styles" {
  interface TypographyVariants {
    fontSecondaryFamily: string;
    fontWeightSemiBold: React.CSSProperties["fontWeight"];
  }
  interface TypographyVariantsOptions {
    fontSecondaryFamily: string;
    fontWeightSemiBold: React.CSSProperties["fontWeight"];
  }
}

export const typographyVariantStyles: TypographyVariantsOptions = {
  fontFamily: minimalFonts.publicSans,
  fontSecondaryFamily: minimalFonts.barlow,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightSemiBold: 600,
  fontWeightBold: 700,
  h1: {
    fontFamily: minimalFonts.barlow,
    fontWeight: 800,
    lineHeight: (80 / 64).toFixed(2),
    fontSize: pxToRem(40),
    ...responsiveFontSizes({ sm: 52, md: 58, lg: 64 }),
  },
  h2: {
    fontFamily: minimalFonts.barlow,
    fontWeight: 800,
    lineHeight: (64 / 48).toFixed(2),
    fontSize: pxToRem(32),
    ...responsiveFontSizes({ sm: 40, md: 44, lg: 48 }),
  },
  h3: {
    fontFamily: minimalFonts.barlow,
    fontWeight: 700,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(24),
    ...responsiveFontSizes({ sm: 26, md: 30, lg: 32 }),
  },
  h4: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 700,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(20),
    ...responsiveFontSizes({ md: 24 }),
  },
  h5: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 700,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(18),
    ...responsiveFontSizes({ sm: 19 }),
  },
  h6: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 600,
    lineHeight: (28 / 18).toFixed(5),
    fontSize: pxToRem(17),
    ...responsiveFontSizes({ sm: 18 }),
  },
  subtitle1: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 600,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(16),
  },
  subtitle2: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 600,
    lineHeight: (22 / 14).toFixed(2),
    fontSize: pxToRem(14),
  },
  body1: {
    fontFamily: minimalFonts.publicSans,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(16),
  },
  body2: {
    fontFamily: minimalFonts.publicSans,
    lineHeight: (22 / 14).toFixed(2),
    fontSize: pxToRem(14),
  },
  caption: {
    fontFamily: minimalFonts.publicSans,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(12),
  },
  overline: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 700,
    lineHeight: (22 / 14).toFixed(5),
    fontSize: pxToRem(12),
    textTransform: "uppercase",
  },
  button: {
    fontFamily: minimalFonts.publicSans,
    fontWeight: 700,
    lineHeight: (24 / 14).toFixed(2),
    fontSize: pxToRem(14),
    textTransform: "unset",
  },
};
