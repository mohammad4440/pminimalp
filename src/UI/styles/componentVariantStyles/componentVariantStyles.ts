"use client";
"use strick";

import {
  componentColors,
  ComponentColorKey,
  ComponentVariantKey,
} from "@/UI/styles/theme";
import {
  variantFilled,
  variantOutlined,
  variantText,
  variantSoft,
  variantWaterSoft,
  variantInverted,
  variantBackgroundColor,
} from "./variants";
import deepmerge from "@/UI/utils/deepmerge";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { Theme, CSSProperties } from "../theme";
import { StandardCSSProperties } from "../styled";

export function keyForComponentVariantStyles(
  color: ComponentColorKey,
  options: ComponentVariantStyleOptions = {},
): string {
  const sxProps = options?.sx ?? 0;

  return [
    color,
    options?.useBoxShadow ? 1 : 0,
    options?.useBoxShadowOnHover ? 1 : 0,
    options?.useOutlinedBoxShadow ? 1 : 0,
    options?.useOutlinedBoxShadowOnHover ? 1 : 0,
    options?.backgroundColor ?? "none",
    options?.backgroundColorOnHover ?? "lighter",
    options?.disableMouseHover ? 1 : 0,
    sxProps,
  ].join("|");
}

/**
 * Caches styles per color/variant by resolver.
 * @param fn - Style function.
 * @param resolver - The resolver to memoize the fun with args.
 * @returns Cache Styles.
 */
export function memoizeComponentVariantStyles<TArgs extends any[], Result>(
  fn: (...args: TArgs) => Result,
  resolver: (...args: TArgs) => string,
) {
  const styleCache = new Map<string, any>();

  return (...args: TArgs) => {
    const key = resolver(...args);
    if (styleCache.has(key)) {
      return styleCache.get(key)!;
    }

    const result = fn(...args);
    styleCache.set(key, result);
    return result;
  };
}

/**
 * variantBoxShadows
 */
function variantBoxShadows(
  theme: Theme,
  color: ComponentColorKey,
  useBoxShadow: ComponentVariantStyleOptions["useBoxShadow"] = false,
): CSSProperties {
  if (!useBoxShadow) return {};

  return {
    boxShadow: theme.vars.customShadows[color],
  };
}

/**
 * variantDarkBorder
 */
function variantDarkBorder(
  useOutlinedBoxShadow: ComponentVariantStyleOptions["useOutlinedBoxShadow"] = false,
): CSSProperties {
  return useOutlinedBoxShadow
    ? {
        boxShadow: `currentColor 0px 0px 0px 0.80px`,
      }
    : {};
}

/**
 * Use to define the component variant (mouse hover) color and styles.
 *
 * @param theme - Mui Theme - required
 * @param color - The color of the component, it supports only `"default" | "standard" | PaletteMinimalColorKey` colors.
 * @param options - The options use to manipulate the variant style.
 * @returns Customized variant (mouse hover) styles ready to use.
 */
export function componentVariantMouseHoverEffects<Color extends string>(
  theme: Theme,
  color: Color | ComponentColorKey,
  options: Omit<
    ComponentVariantStyleOptions,
    "backgroundColor" | "useOutlinedBoxShadow" | "useBoxShadow"
  > = {},
): CSSProperties {
  const backgroundColorOnHover = options?.backgroundColorOnHover ?? "lighter";
  if (options?.disableMouseHover) return {};

  return {
    "&:hover": {
      ...variantBackgroundColor(theme, color, backgroundColorOnHover),
      ...variantDarkBorder(options?.useOutlinedBoxShadowOnHover),
      ...variantBoxShadows(
        theme,
        color as ComponentColorKey,
        options?.useBoxShadowOnHover,
      ),
    },
  };
}

/**
 * Use to test the color that contains only `"default" | "standard" | PaletteColors` colors.
 *
 * @param color - The color to test.
 * @param colorArr - Define the colorArr to test the color.
 * @returns Boolean
 */
export function testColor<Color extends string>(
  color: Color,
  colorArr: string[] | undefined = componentColors,
): boolean {
  return colorArr.includes(color as string);
}

const resolveVariantStyles = <
  <TColor>(
    color: TColor | ComponentColorKey,
    options?: ComponentVariantStyleOptions,
  ) => ComponentVariantStyleVariants
>memoizeComponentVariantStyles(
  (
    color: ComponentColorKey,
    options: ComponentVariantStyleOptions = {},
  ): ComponentVariantStyleVariants => {
    if (!testColor(color as ComponentColorKey)) color = "standard";

    /**
     * External Styles
     */
    const externalStyles = (theme: Theme) => {
      const resolvedSxProps = resolveMaybeFn(options?.sx, theme);
      return {
        ...variantBackgroundColor(theme, color, options?.backgroundColor),
        ...variantBoxShadows(theme, color, options?.useBoxShadow),
        ...variantDarkBorder(options?.useOutlinedBoxShadow),
        ...componentVariantMouseHoverEffects(theme, color, options),
        ...resolvedSxProps,
      };
    };

    return {
      filled: (theme) =>
        deepmerge(variantFilled(theme, color), externalStyles(theme)),
      outlined: (theme, disableBorder) =>
        deepmerge(
          {
            ...variantOutlined(theme, color, disableBorder),
            backgroundColor: "transparent",
          },
          externalStyles(theme),
        ),
      text: (theme, params) =>
        deepmerge(
          {
            ...(!params?.omitBackgroundProperty && {
              backgroundColor: "transparent",
            }),
            ...variantText(theme, color, params?.cssProperty ?? "color"),
          },
          externalStyles(theme),
        ),
      soft: (theme) =>
        deepmerge(variantSoft(theme, color), externalStyles(theme)),
      waterSoft: (theme) =>
        deepmerge(variantWaterSoft(theme, color), externalStyles(theme)),
      inverted: (theme) =>
        deepmerge(variantInverted(theme, color), externalStyles(theme)),
    };
  },
  (color, options) => keyForComponentVariantStyles(color, options),
);

/**
 * Use to define the component variant color and styles.
 *
 * This is an advanced style function, that generates 6 variants with 9 colors styles for component very easily.
 *
 * @param color - The color of the component, it supports only `"default" | "standard" | PaletteMinimalColorKey` colors.
 * @param options - The options use to manipulate the variant style.
 * @returns Customized variant styles ready to use.
 */

/**
 * Resolves and returns the style object for a given component variant and color.
 *
 * This utility is the core variant styling function of the design system. It
 * generates consistent styles for **6 supported variants** (e.g., `filled`,
 * `outlined`, `soft`, etc.) across **9 color options** (e.g., `default`,
 * `standard`, and theme palette colors).
 *
 * It ensures all variant styles are strongly typed, centralized, and easily
 * extendable. The function also supports override options, allowing component
 * styles to be customized without breaking consistency across the system.
 *
 * ### Example
 * ```tsx
 * const filledStyles = componentVariantStyles("primary", "filled",
 *  { backgroundColorOnHover: "dark", useBoxShadowOnHover: true, });
 * // Returns the filled variant style object for primary color
 *
 * // call the variant styles directly in sx props, that can receive the mui theme, because all the variants are returned as function.
 * <CustomButton sx={(theme) => filledStyles(theme)}>Primary</CustomButton>
 * ```
 *
 * @param color - The component color. Supports `"default" | "standard" | PaletteMinimalColorKey"`.
 * @param options - Optional configuration for variant style resolution,
 * such as `useBoxShadowOnHover` type, state overrides, or custom behavior.
 *
 * - If componentVariantStyles("primary", "all", {...})
 * @returns A computed style object (`ComponentVariantStyleVariants`)
 * ready to be applied directly to a component.
 *
 * - If componentVariantStyles("primary", "filled", {...})
 * @returns A style function ready to be applied directly to a component.
 */
function componentVariantStyles<
  TColor,
  TVariant extends ComponentVariantKey | "all",
>(
  color: TColor | ComponentColorKey,
  variant: TVariant = "all" as TVariant,
  options?: ComponentVariantStyleOptions,
): TVariant extends "all"
  ? ComponentVariantStyleVariants
  : ComponentVariantStyleVariants[TVariant extends ComponentVariantKey
      ? TVariant
      : never] {
  type ReturnVal = TVariant extends "all"
    ? ComponentVariantStyleVariants
    : ComponentVariantStyleVariants[TVariant extends ComponentVariantKey
        ? TVariant
        : never];
  const styles = resolveVariantStyles(color, options);

  if (variant === "all") return styles as ReturnVal;
  return styles[
    variant as TVariant extends ComponentVariantKey ? TVariant : never
  ] as ReturnVal;
}

export interface OverridableVariantStyleOptions {
  /**
   * Overrides the default variant style options.
   */
  variantStyleOptions?: ComponentVariantStyleOptions;
}

export interface ComponentVariantStyleVariantTextParams {
  /**
   * Use to change the default color property to backgroundColor and other properties
   */
  cssProperty?: keyof CSSProperties;
  /**
   * If it's true, the backgroundColor will be removed.
   */
  omitBackgroundProperty?: boolean;
}

export interface ComponentVariantStyleVariants {
  /**
   * Defines the `filled` variant styles, it also can be used for `filled` variant.
   *
   * @param {Theme} theme - The mui Theme
   * @returns filled variant styles for component.
   */
  filled: (theme: Theme) => StandardCSSProperties;
  /**
   * Defines the `outlined` variant styles.
   *
   * @param {Theme} theme - The mui Theme
   * @param {boolean} disableBorder - If it's true, the `borderWidth` and `borderStyle` will be removed.
   * @returns Outlined variant styles for component.
   */
  outlined: (theme: Theme, disableBorder?: boolean) => StandardCSSProperties;
  /**
   * Defines the `text` variant styles.
   *
   * @param {Theme} theme - The mui Theme
   * @param {} params - Changes the properties of the text variant.
   * @returns Text variant styles for component.
   */
  text: (
    theme: Theme,
    params?: ComponentVariantStyleVariantTextParams,
  ) => StandardCSSProperties;
  /**
   * Defines the `soft` variant styles.
   *
   * @param {Theme} theme - The mui Theme
   * @returns Soft variant styles for component.
   */
  soft: (theme: Theme) => StandardCSSProperties;
  /**
   * Defines the `waterSoft` variant styles.
   *
   * @param {Theme} theme - The mui Theme
   * @returns Water Soft variant styles for component.
   */
  waterSoft: (theme: Theme) => StandardCSSProperties;
  /**
   * Defines the `inverted` variant styles.
   *
   * @param {Theme} theme - The mui Theme
   * @returns Inverted variant styles for component.
   */
  inverted: (theme: Theme) => StandardCSSProperties;
}

type VariantBackground =
  | "lighter"
  | "light"
  | "soft"
  | "main"
  | "dark"
  | "inverted"
  | "none";

export interface ComponentVariantStyleOptions {
  /**
   * If it's true, the box-shadow will be applied.
   * @default false
   */
  useBoxShadow?: boolean;
  /**
   * If it's true, the box-shadow will be applied on mouse hover.
   * @default false
   */
  useBoxShadowOnHover?: boolean;
  /**
   * Defines the background color, this will override the default backgroundColor.
   * @default "none"
   */
  backgroundColor?: VariantBackground;
  /**
   * Defines the background color on mouse hover.
   * @default "lighter"
   */
  backgroundColorOnHover?: VariantBackground;
  /**
   * If it's true, the outlined box-shadow will be applied on mouse hover.
   * @default false
   */
  useOutlinedBoxShadowOnHover?: boolean;
  /**
   * If it's true, the outlined box-shadow will be applied.
   * @default false
   */
  useOutlinedBoxShadow?: boolean;
  /**
   * If it's true, the mouse hover will be disabled.
   * @default false
   */
  disableMouseHover?: boolean;
  /**
   * A style function to override the default variant styles.
   * @default {}
   */
  sx?: StandardCSSProperties | ((theme: Theme) => StandardCSSProperties);
}

export default componentVariantStyles;
