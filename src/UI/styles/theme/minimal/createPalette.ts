"use client";

import {
  ColorChannel,
  createPaletteChannel,
  varAlpha,
} from "@/UI/styles/colorManipulator";
import { CommonColors, PaletteOptions } from "../createPalette";

export const greyPalette: MinimalPalette["grey"] = createPaletteChannel({
  "50": "rgb(252, 253, 253)",
  "100": "rgb(249, 250, 251)",
  "200": "rgb(244, 246, 248)",
  "300": "rgb(223, 227, 232)",
  "400": "rgb(196, 205, 213)",
  "500": "rgb(145, 158, 171)",
  "600": "rgb(99, 115, 129)",
  "700": "rgb(69, 79, 91)",
  "800": "rgb(28, 37, 46)",
  "900": "rgb(20, 26, 33)",
});

function getLight() {
  return {
    divider: varAlpha(greyPalette["500Channel"], "20%"),
    dividerChannel: 145,
    shared: {
      inputUnderline: varAlpha(greyPalette["500Channel"], "32%"),
      inputOutlined: varAlpha(greyPalette["500Channel"], "20%"),
      paperOutlined: varAlpha(greyPalette["500Channel"], "16%"),
      buttonOutlined: varAlpha(greyPalette["500Channel"], "32%"),
    },
    text: createPaletteChannel({
      primary: greyPalette[800],
      secondary: greyPalette[600],
      disabled: greyPalette[500],
    }),
    background: createPaletteChannel({
      paper: "rgb(255, 255, 255)",
      default: "rgb(255, 255, 255)",
      neutral: greyPalette[200],
    }),
    action: {
      active: greyPalette[600],
      activeChannel: greyPalette["600Channel"],
      hover: varAlpha(greyPalette["500Channel"], "8%"),
      selected: varAlpha(greyPalette["500Channel"], "16%"),
      focus: varAlpha(greyPalette["500Channel"], "24%"),
      disabled: varAlpha(greyPalette["500Channel"], "80%"),
      disabledBackground: varAlpha(greyPalette["500Channel"], "24%"),
      hoverOpacity: 0.08,
      selectedOpacity: 0.08,
      focusOpacity: 0.12,
      activatedOpacity: 0.12,
      disabledOpacity: 0.48,
      selectedChannel: 145,
      borderRadius: 8,
    },
    TableCell: {
      border: varAlpha(greyPalette["500Channel"], "20%"),
    },
  };
}

function getDark() {
  return {
    divider: varAlpha(greyPalette["500Channel"], "20%"),
    dividerChannel: 145,
    shared: {
      inputUnderline: varAlpha(greyPalette["500Channel"], "32%"),
      inputOutlined: varAlpha(greyPalette["500Channel"], "20%"),
      paperOutlined: varAlpha(greyPalette["500Channel"], "16%"),
      buttonOutlined: varAlpha(greyPalette["500Channel"], "32%"),
    },
    text: createPaletteChannel({
      primary: "rgb(255, 255, 255)",
      secondary: greyPalette[500],
      disabled: greyPalette[500],
    }),
    background: createPaletteChannel({
      paper: greyPalette[800],
      default: greyPalette[900],
      neutral: "rgb(40, 50, 61)",
    }),
    action: {
      active: greyPalette[500],
      activeChannel: greyPalette["500Channel"],
      hover: varAlpha(greyPalette["500Channel"], "8%"),
      selected: varAlpha(greyPalette["500Channel"], "16%"),
      focus: varAlpha(greyPalette["500Channel"], "24%"),
      disabled: varAlpha(greyPalette["500Channel"], "80%"),
      disabledBackground: varAlpha(greyPalette["500Channel"], "24%"),
      hoverOpacity: 0.08,
      selectedOpacity: 0.08,
      focusOpacity: 0.12,
      activatedOpacity: 0.12,
      disabledOpacity: 0.48,
      selectedChannel: 145,
      borderRadius: 8,
    },
    TableCell: {
      border: varAlpha(greyPalette["500Channel"], "24%"),
    },
  };
}

export function createMinimalPalette(
  mode: PaletteOptions["mode"] = "light",
): MinimalPalette {
  let modeHydrated;
  if (mode === "light") {
    modeHydrated = getLight();
  } else if (mode === "dark") {
    modeHydrated = getDark();
  }

  return {
    primary: createPaletteChannel({
      lighter: "rgb(208, 236, 254)",
      light: "rgb(115, 186, 251)",
      main: "rgb(24, 119, 242)",
      dark: "rgb(12, 68, 174)",
      darker: "rgb(4, 33, 116)",
      contrastText: "rgb(255, 255, 255)",
    }),
    primaryMain: createPaletteChannel({
      lighter: "rgb(200, 250, 214)",
      light: "rgb(91, 228, 155)",
      main: "rgb(0, 167, 111)",
      dark: "rgb(0, 120, 103)",
      darker: "rgb(0, 75, 80)",
      contrastText: "rgb(255, 255, 255)",
    }),
    secondary: createPaletteChannel({
      lighter: "rgb(239, 214, 255)",
      light: "rgb(198, 132, 255)",
      main: "rgb(142, 51, 255)",
      dark: "rgb(81, 25, 183)",
      darker: "rgb(39, 9, 122)",
      contrastText: "rgb(255, 255, 255)",
    }),
    info: createPaletteChannel({
      lighter: "rgb(202, 253, 245)",
      light: "rgb(97, 243, 243)",
      main: "rgb(0, 184, 217)",
      dark: "rgb(0, 108, 156)",
      darker: "rgb(0, 55, 104)",
      contrastText: "rgb(255, 255, 255)",
    }),
    success: createPaletteChannel({
      lighter: "rgb(211, 252, 210)",
      light: "rgb(119, 237, 139)",
      main: "rgb(34, 197, 94)",
      dark: "rgb(17, 141, 87)",
      darker: "rgb(6, 94, 73)",
      contrastText: "rgb(255, 255, 255)",
    }),
    warning: createPaletteChannel({
      lighter: "rgb(255, 245, 204)",
      light: "rgb(255, 214, 102)",
      main: "rgb(255, 171, 0)",
      dark: "rgb(183, 110, 0)",
      darker: "rgb(122, 65, 0)",
      contrastText: greyPalette[800],
    }),
    error: createPaletteChannel({
      lighter: "rgb(255, 233, 213)",
      light: "rgb(255, 172, 130)",
      main: "rgb(255, 86, 48)",
      dark: "rgb(183, 29, 24)",
      darker: "rgb(122, 9, 22)",
      contrastText: "rgb(255, 255, 255)",
    }),
    grey: greyPalette,
    common: createPaletteChannel({
      black: "rgb(0, 0, 0)",
      white: "rgb(255, 255, 255)",
    }),
    ...modeHydrated,
  } as unknown as MinimalPalette;
}

type PaletteExtendColor = Record<PaletteMinimalColorExtend, string> &
  Record<`${PaletteMinimalColorExtend}Channel`, ColorChannel>;
export type MinimalPalette = {
  primaryMain: PaletteExtendColor;
  primary: PaletteExtendColor;
  secondary: PaletteExtendColor;
  info: PaletteExtendColor;
  success: PaletteExtendColor;
  warning: PaletteExtendColor;
  error: PaletteExtendColor;
  common: Pick<CommonColors, "black" | "white"> &
    Record<"blackChannel" | "whiteChannel", ColorChannel>;
  divider: string;
  dividerChannel: number;
  grey: Record<PaletteMinimalGreyChannel, string> &
    Record<`${PaletteMinimalGreyChannel}Channel`, ColorChannel>;
  text: Record<PaletteText, string> &
    Record<`${PaletteText}Channel`, ColorChannel>;
  background: Record<PaletteBackground, string> &
    Record<`${PaletteBackground}Channel`, ColorChannel>;
  shared: PaletteShared;
  action: PaletteBaseAction;
};

/**
 * Keys for the palette colors
 */
export type PaletteMinimalColorKey =
  | "primaryMain"
  | "primary"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "error";

/**
 * Extend for the palette values
 */
export type PaletteMinimalColorExtend =
  | "lighter"
  | "light"
  | "main"
  | "dark"
  | "darker"
  | "contrastText";

/**
 * palette Text
 */
export type PaletteText = "primary" | "secondary" | "disabled";

/**
 * palette Background
 */
export type PaletteBackground = "paper" | "default" | "neutral";

export interface PaletteShared {
  inputUnderline: string;
  inputOutlined: string;
  paperOutlined: string;
  buttonOutlined: string;
}

/**
 * palette action
 */
interface PaletteBaseAction {
  active: string;
  hover: string;
  selected: string;
  focus: string;
  disabled: string;
  disabledBackground: string;
  hoverOpacity: number;
  selectedOpacity: number;
  focusOpacity: number;
  activatedOpacity: number;
  disabledOpacity: number;
  activeChannel: string;
  selectedChannel: number;
  borderRadius: number;
}

/**
 * GreyChannel for the palette grey colors
 */
export type PaletteMinimalGreyChannel =
  | "50"
  | "100"
  | "200"
  | "300"
  | "400"
  | "500"
  | "600"
  | "700"
  | "800"
  | "900";

/**
 * Palette create shadows function
 */
export type PaletteMinimalCreateShadowKey =
  | "z1"
  | "z4"
  | "z8"
  | "z12"
  | "z16"
  | "z20"
  | "z24"
  | "card"
  | "dialog"
  | "dropdown";
