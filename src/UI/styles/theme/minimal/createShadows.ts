"use client";

import { ColorChannel, varAlpha } from "@/UI/styles/colorManipulator";
import {
  createMinimalPalette,
  greyPalette,
  PaletteMinimalCreateShadowKey,
} from "./createPalette";
import { Shadows } from "../shadows";

export const createMinimalShadowColor = (
  colorChannel: ColorChannel,
): string => {
  return `0 8px 16px 0 ${varAlpha(colorChannel, 0.24)}`;
};

const minimalShadowKey: PaletteMinimalCreateShadowKey[] = [
  "z1",
  "z4",
  "z8",
  "z12",
  "z16",
  "z20",
  "z24",
  "card",
  "dialog",
  "dropdown",
];

export function createMinimalShadow(
  colorChannel: ColorChannel,
  shadowType: "inset" | "outset" = "outset",
): Record<PaletteMinimalCreateShadowKey, string> {
  const renderType = shadowType === "outset" ? "" : "inset ";

  return {
    z1: `${renderType}0 1px 2px 0 ${varAlpha(colorChannel, "16%")}`,
    z4: `${renderType}0 4px 8px 0 ${varAlpha(colorChannel, "16%")}`,
    z8: `${renderType}0 8px 16px 0 ${varAlpha(colorChannel, "16%")}`,
    z12: `${renderType}0 12px 24px -4px ${varAlpha(colorChannel, "16%")}`,
    z16: `${renderType}0 16px 32px -4px ${varAlpha(colorChannel, "16%")}`,
    z20: `${renderType}0 20px 40px -4px ${varAlpha(colorChannel, "16%")}`,
    z24: `${renderType}0 24px 48px 0 ${varAlpha(colorChannel, "16%")}`,
    dialog: `${renderType}-40px 40px 80px -8px ${varAlpha(colorChannel, 0.24)}`,
    card: `${renderType}0 0 2px 0 ${varAlpha(
      colorChannel,
      0.2,
    )}, 0 12px 24px -4px ${varAlpha(colorChannel, 0.12)}`,
    dropdown: `${renderType}0 0 2px 0 ${varAlpha(
      colorChannel,
      0.24,
    )}, -20px 20px 40px -4px ${varAlpha(colorChannel, 0.24)}`,
  };
}

export function createCustomShadows(colorChannel: ColorChannel): Shadows {
  const color1 = varAlpha(colorChannel, "20%");
  const color2 = varAlpha(colorChannel, "14%");
  const color3 = varAlpha(colorChannel, "12%");

  return [
    "none",
    `0px 2px 1px -1px ${color1},0px 1px 1px 0px ${color2},0px 1px 3px 0px ${color3}`,
    `0px 3px 1px -2px ${color1},0px 2px 2px 0px ${color2},0px 1px 5px 0px ${color3}`,
    `0px 3px 3px -2px ${color1},0px 3px 4px 0px ${color2},0px 1px 8px 0px ${color3}`,
    `0px 2px 4px -1px ${color1},0px 4px 5px 0px ${color2},0px 1px 10px 0px ${color3}`,
    `0px 3px 5px -1px ${color1},0px 5px 8px 0px ${color2},0px 1px 14px 0px ${color3}`,
    `0px 3px 5px -1px ${color1},0px 6px 10px 0px ${color2},0px 1px 18px 0px ${color3}`,
    `0px 4px 5px -2px ${color1},0px 7px 10px 1px ${color2},0px 2px 16px 1px ${color3}`,
    `0px 5px 5px -3px ${color1},0px 8px 10px 1px ${color2},0px 3px 14px 2px ${color3}`,
    `0px 5px 6px -3px ${color1},0px 9px 12px 1px ${color2},0px 3px 16px 2px ${color3}`,
    `0px 6px 6px -3px ${color1},0px 10px 14px 1px ${color2},0px 4px 18px 3px ${color3}`,
    `0px 6px 7px -4px ${color1},0px 11px 15px 1px ${color2},0px 4px 20px 3px ${color3}`,
    `0px 7px 8px -4px ${color1},0px 12px 17px 2px ${color2},0px 5px 22px 4px ${color3}`,
    `0px 7px 8px -4px ${color1},0px 13px 19px 2px ${color2},0px 5px 24px 4px ${color3}`,
    `0px 7px 9px -4px ${color1},0px 14px 21px 2px ${color2},0px 5px 26px 4px ${color3}`,
    `0px 8px 9px -5px ${color1},0px 15px 22px 2px ${color2},0px 6px 28px 5px ${color3}`,
    `0px 8px 10px -5px ${color1},0px 16px 24px 2px ${color2},0px 6px 30px 5px ${color3}`,
    `0px 8px 11px -5px ${color1},0px 17px 26px 2px ${color2},0px 6px 32px 5px ${color3}`,
    `0px 9px 11px -5px ${color1},0px 18px 28px 2px ${color2},0px 7px 34px 6px ${color3}`,
    `0px 9px 12px -6px ${color1},0px 19px 29px 2px ${color2},0px 7px 36px 6px ${color3}`,
    `0px 10px 13px -6px ${color1},0px 20px 31px 3px ${color2},0px 8px 38px 7px ${color3}`,
    `0px 10px 13px -6px ${color1},0px 21px 33px 3px ${color2},0px 8px 40px 7px ${color3}`,
    `0px 10px 14px -6px ${color1},0px 22px 35px 3px ${color2},0px 8px 42px 7px ${color3}`,
    `0px 11px 14px -7px ${color1},0px 23px 36px 3px ${color2},0px 9px 44px 8px ${color3}`,
    `0px 11px 15px -7px ${color1},0px 24px 38px 3px ${color2},0px 9px 46px 8px ${color3}`,
  ];
}

export interface MinimalShadows
  extends Record<PaletteMinimalCreateShadowKey, string> {
  default: string;
  standard: string;
  primary: string;
  primaryMain: string;
  secondary: string;
  info: string;
  success: string;
  warning: string;
  error: string;
}

export function generateCustomShadows(
  mode: "light" | "dark" = "light",
): MinimalShadows {
  const palette = createMinimalPalette(mode);
  const otherShadows = {} as Record<string, any>;

  minimalShadowKey.forEach((elm) => {
    otherShadows[elm] = createMinimalShadow(
      mode === "light"
        ? palette.grey["500Channel"]
        : palette.common.blackChannel,
    )[elm as PaletteMinimalCreateShadowKey];
  });

  return {
    default: createMinimalShadowColor(palette.grey["400Channel"]),
    standard: createMinimalShadowColor(palette.grey["800Channel"]),
    primary: createMinimalShadowColor(palette.primary.mainChannel),
    primaryMain: createMinimalShadowColor(palette.primaryMain.mainChannel),
    secondary: createMinimalShadowColor(palette.secondary.mainChannel),
    info: createMinimalShadowColor(palette.info.mainChannel),
    success: createMinimalShadowColor(palette.success.mainChannel),
    warning: createMinimalShadowColor(palette.warning.mainChannel),
    error: createMinimalShadowColor(palette.error.mainChannel),
    ...otherShadows,
  } as unknown as MinimalShadows;
}

export type ShadowObject = {
  [K in
    | 0
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20
    | 21
    | 22
    | 23
    | 24]: string;
};

export function createShadows(mode: "light" | "dark" = "light"): ShadowObject {
  return {
    0: "none",
    ...Object.fromEntries(
      Array.from({ length: 24 }, (_, i) => [
        i + 1,
        createCustomShadows(
          mode === "light" ? greyPalette["500Channel"] : "0 0 0",
        )[i + 1],
      ]),
    ),
  } as ShadowObject;
}
