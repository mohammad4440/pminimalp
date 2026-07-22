"use client";

import {
  TypographyVariant as MuiTypographyVariant,
  TypographyStyle as MuiTypographyStyle,
  TypographyVariants as MuiTypographyVariants,
  TypographyVariantsOptions as MuiTypographyVariantsOptions,
  private_createTypography,
} from "@mui/material/styles";
import { Palette } from "./theme/createPalette";

export type TypographyVariant = MuiTypographyVariant;
export type TypographyStyle = MuiTypographyStyle;
export interface TypographyVariants extends MuiTypographyVariants {}
export interface TypographyVariantsOptions
  extends MuiTypographyVariantsOptions {}

export default function createTypography(
  palette: Palette,
  typography:
    | TypographyVariantsOptions
    | ((palette: Palette) => TypographyVariantsOptions)
): TypographyVariants {
  return private_createTypography(palette, typography);
}
