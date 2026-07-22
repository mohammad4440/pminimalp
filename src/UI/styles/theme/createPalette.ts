import {
  PaletteMode as MuiPaletteMode,
  Color as MuiColor,
  CommonColors as MuiCommonColors,
  TypeText as MuiTypeText,
  TypeAction as MuiTypeAction,
  TypeBackground as MuiTypeBackground,
  PaletteColorOptions as MuiPaletteColorOptions,
  SimplePaletteColorOptions as MuiSimplePaletteColorOptions,
  PaletteColor as MuiPaletteColor,
  Palette as MuiPalette,
  PaletteOptions as MuiPaletteOptions,
} from "@mui/material/styles";

export type PaletteMode = MuiPaletteMode;
export interface Color extends MuiColor {}
export interface CommonColors extends MuiCommonColors {}
export interface TypeText extends MuiTypeText {}
export interface TypeAction extends MuiTypeAction {}
export interface TypeBackground extends MuiTypeBackground {}

export type PaletteColorOptions = MuiPaletteColorOptions;
export interface SimplePaletteColorOptions
  extends MuiSimplePaletteColorOptions {}
export interface PaletteColor extends MuiPaletteColor {}
export interface Palette extends MuiPalette {}
export interface PaletteOptions extends MuiPaletteOptions {}

/**
 * The color keys use for component color prop, color="primary" etc...
 */
export type ComponentColorKey =
  | "default"
  | "standard"
  | "primary"
  | "primaryMain"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "error";
export type ComponentColorClasses<UseAllColors extends boolean = false> = {
  /** Styles applied to the root element if `color="default"`. */
  colorDefault: string;
  /** Styles applied to the root element if `color="standard"`. */
  colorStandard: string;
  /** Styles applied to the root element if `color="primaryMain"`. */
  colorPrimaryMain: string;
} & (UseAllColors extends true
  ? {
      /** Styles applied to the root element if `color="primary"`. */
      colorPrimary: string;
      /** Styles applied to the root element if `color="secondary"`. */
      colorSecondary: string;
      /** Styles applied to the root element if `color="info"`. */
      colorInfo: string;
      /** Styles applied to the root element if `color="success"`. */
      colorSuccess: string;
      /** Styles applied to the root element if `color="warning"`. */
      colorWarning: string;
      /** Styles applied to the root element if `color="error"`. */
      colorError: string;
    }
  : {});

/**
 * The variant keys use for component variant prop, variant="outlined" etc...
 */
export type ComponentVariantKey =
  | "filled"
  | "outlined"
  | "text"
  | "soft"
  | "waterSoft"
  | "inverted";

export type ComponentVariantClasses<UseAllVariants extends boolean = false> = {
  /** Styles applied to the root element if `variant="filled"`. */
  filled: string;
  /** Styles applied to the root element if `variant="soft"`. */
  soft: string;
  /** Styles applied to the root element if `variant="waterSoft"`. */
  waterSoft: string;
  /** Styles applied to the root element if `variant="inverted"`. */
  inverted: string;
} & (UseAllVariants extends true
  ? {
      /** Styles applied to the root element if `variant="outlined"`. */
      outlined: string;
      /** Styles applied to the root element if `variant="text"`. */
      text: string;
    }
  : {});

// -------------------------------------------------

export const componentColors: ComponentColorKey[] = [
  "default",
  "standard",
  "primary",
  "primaryMain",
  "secondary",
  "info",
  "success",
  "warning",
  "error",
];
export function setComponentColorClasses(
  classes: Record<string, any>,
  getComponentUtilityClass: (slot: string) => string,
  useAllColors: boolean = false,
) {
  const colorClasses: (keyof ComponentColorClasses)[] = [
    "colorDefault",
    "colorStandard",
    "colorPrimaryMain",
    ...(useAllColors
      ? ([
          "colorPrimary",
          "colorSecondary",
          "colorInfo",
          "colorSuccess",
          "colorWarning",
          "colorError",
        ] as unknown as (keyof ComponentColorClasses)[])
      : []),
  ];

  for (const colorClass of colorClasses) {
    classes[colorClass] = getComponentUtilityClass(colorClass);
  }
}

export const componentVariants: ComponentVariantKey[] = [
  "filled",
  "outlined",
  "text",
  "soft",
  "waterSoft",
  "inverted",
];
export function setComponentVariantClasses(
  classes: Record<string, any>,
  getComponentUtilityClass: (slot: string) => string,
  useAllVariants: boolean = false,
  customVariants?: string[] | ReadonlyArray<string>,
) {
  const variantClasses: (keyof ComponentVariantClasses)[] =
    (customVariants as any) ??
    (useAllVariants
      ? (componentVariants as unknown as (keyof ComponentVariantClasses)[])
      : ["filled", "soft", "waterSoft", "inverted"]);

  for (const variantClass of variantClasses) {
    classes[variantClass] = getComponentUtilityClass(variantClass);
  }
}
