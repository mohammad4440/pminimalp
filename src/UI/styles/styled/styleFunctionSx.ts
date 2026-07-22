"use client";

import MuistyleFunctionSx, {
  AliasesCSSProperties as MuiAliasesCSSProperties,
  AllSystemCSSProperties as MuiAllSystemCSSProperties,
  CSSPseudoSelectorProps as MuiCSSPseudoSelectorProps,
  CSSSelectorObject as MuiCSSSelectorObject,
  CSSSelectorObjectOrCssVariables as MuiCSSSelectorObjectOrCssVariables,
  OverwriteCSSProperties as MuiOverwriteCSSProperties,
  ResponsiveStyleValue as MuiResponsiveStyleValue,
  StandardCSSProperties as MuiStandardCSSProperties,
  StyleFunctionSx as MuiStyleFunctionSx,
  SxConfig as MuiSxConfig,
  SxConfigRecord as MuiSxConfigRecord,
  SxProps as MuiSxProps,
  SystemCssProperties as MuiSystemCssProperties,
  SystemStyleObject as MuiSystemStyleObject,
  extendSxProp as MuiextendSxProp,
  unstable_createStyleFunctionSx as Muiunstable_createStyleFunctionSx,
  unstable_defaultSxConfig,
} from "@mui/system/styleFunctionSx";

export interface AliasesCSSProperties extends MuiAliasesCSSProperties {}
/**
 * Map of all available CSS properties (including aliases) and their raw value.
 * Only used internally to map CSS properties to input types (responsive value,
 * theme function or nested) in `SystemCssProperties`.
 */
export interface AllSystemCSSProperties extends MuiAllSystemCSSProperties {}
/**
 * Map of all CSS pseudo selectors (`:hover`, `:focus`, ...).
 */
export type CSSPseudoSelectorProps<Theme extends object = {}> =
  MuiCSSPseudoSelectorProps<Theme>;
/**
 * Map all nested selectors.
 */
export interface CSSSelectorObject<Theme extends object = {}>
  extends MuiCSSSelectorObject<Theme> {}
/**
 * Map all nested selectors and CSS variables.
 */
export interface CSSSelectorObjectOrCssVariables<Theme extends object = {}>
  extends MuiCSSSelectorObjectOrCssVariables<Theme> {}

export interface OverwriteCSSProperties extends MuiOverwriteCSSProperties {}
/**
 * The `css` function accepts arrays as values for mobile-first responsive styles.
 * Note that this extends to non-theme values also. For example `display=['none', 'block']`
 * will also works.
 */
export type ResponsiveStyleValue<T> = MuiResponsiveStyleValue<T>;
export type StandardCSSProperties = MuiStandardCSSProperties;
export interface StyleFunctionSx extends MuiStyleFunctionSx {}
export type SxConfig = MuiSxConfig;
export interface SxConfigRecord extends MuiSxConfigRecord {}

/**
 * The `SxProps` can be either object or function
 */
export type SxProps<Theme extends object = {}> = MuiSxProps<Theme>;

export type SystemCssProperties<Theme extends object = {}> =
  MuiSystemCssProperties<Theme>;
/**
 * The `SystemStyleObject` defines custom properties that will be transformed to
 * their corresponding values from the `Theme`. Other valid CSS properties are also allowed.
 */
export type SystemStyleObject<Theme extends object = {}> =
  MuiSystemStyleObject<Theme>;

export function extendSxProp<
  Props extends {
    sx?: SxProps<any>;
  } = {},
>(props: Props): Props {
  return MuiextendSxProp(props);
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export function unstable_createStyleFunctionSx(
  styleFunctionMapping: Record<string, StyleFunctionSx>
): StyleFunctionSx {
  return Muiunstable_createStyleFunctionSx(styleFunctionMapping);
}

export const defaultSxConfig: SxConfig = unstable_defaultSxConfig;

export const styleFunctionSx: StyleFunctionSx = MuistyleFunctionSx;
