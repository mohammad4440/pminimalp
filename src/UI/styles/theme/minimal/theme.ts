"use client";

import { ColorChannel } from "../../colorManipulator";
import { minimalFonts, MinimalFonts } from "./fonts";
import {
  createMinimalPalette,
  MinimalPalette,
  PaletteMinimalCreateShadowKey,
} from "./createPalette";
import {
  createMinimalShadow,
  createShadows,
  generateCustomShadows,
  MinimalShadows,
  ShadowObject,
} from "./createShadows";

export interface MinimalTheme {
  /**
   * Create custom shadow
   */
  createShadow: (
    colorChannel: ColorChannel,
    shadowType?: "inset" | "outset",
  ) => Record<PaletteMinimalCreateShadowKey, string>;
  /**
   * Palette
   */
  palette: MinimalPalette;
  spacing: string;
  /**
   * Shadows
   */
  shadows: ShadowObject;
  /**
   * CustomShadows
   */
  customShadows: MinimalShadows;
  /**
   * Opacity
   */
  opacity: {
    inputPlaceholder: number;
    inputUnderline: number;
    switchTrackDisabled: number;
    switchTrack: number;
    "outlined-border": number;
    "soft-bg": number;
    "soft-hoverBg": number;
    "soft-commonBg": number;
    "soft-commonHoverBg": number;
    "soft-border": number;
  };
  /**
   * Shape
   */
  shape: {
    borderRadius: number;
  };
}

export function createMinimalThemeInput({
  mode = "light",
}: {
  mode?: "light" | "dark";
}): MinimalTheme {
  return {
    createShadow: createMinimalShadow,
    palette: createMinimalPalette(mode),
    spacing: "8px",
    shadows: createShadows(mode),
    customShadows: generateCustomShadows(mode),
    opacity: {
      inputPlaceholder: 1,
      inputUnderline: 0.32,
      switchTrackDisabled: 0.48,
      switchTrack: 1,
      "outlined-border": 0.48,
      "soft-bg": 0.16,
      "soft-commonBg": 0.08,
      "soft-hoverBg": 0.32,
      "soft-commonHoverBg": 0.16,
      "soft-border": 0.24,
    },
    shape: {
      borderRadius: 8,
    },
  };
}
