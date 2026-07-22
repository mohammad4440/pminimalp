"use client";

import {
  MUIStyledComponent as MuiMUIStyledComponent,
  SerializedStyles as MuiSerializedStyles,
  CSSProperties,
  CSSPropertiesWithMultiValues as MuiCSSPropertiesWithMultiValues,
  CSSPseudos as MuiCSSPseudos,
  CSSOthersObject as MuiCSSOthersObject,
  CSSPseudosForCSSObject as MuiCSSPseudosForCSSObject,
  ArrayCSSInterpolation as MuiArrayCSSInterpolation,
  CSSOthersObjectForCSSObject as MuiCSSOthersObjectForCSSObject,
  CSSObject as MuiCSSObject,
  ComponentSelector as MuiComponentSelector,
  Keyframes as MuiKeyframes,
  Equal as MuiEqual,
  InterpolationPrimitive as MuiInterpolationPrimitive,
  CSSInterpolation as MuiCSSInterpolation,
  FunctionInterpolation as MuiFunctionInterpolation,
  ArrayInterpolation as MuiArrayInterpolation,
  Interpolation as MuiInterpolation,
  FilteringStyledOptions as MuiFilteringStyledOptions,
  CreateStyledComponent as MuiCreateStyledComponent,
} from "@mui/styled-engine";

export type MUIStyledComponent<
  ComponentProps extends {},
  SpecificComponentProps extends {} = {},
  JSXProps extends {} = {},
> = MuiMUIStyledComponent<ComponentProps, SpecificComponentProps, JSXProps>;

export interface SerializedStyles extends MuiSerializedStyles {}

export type StyledEngineCSSProperties = CSSProperties;
export type CSSPropertiesWithMultiValues = MuiCSSPropertiesWithMultiValues;

// TODO v6 - check if we can drop the unknown, as it breaks the autocomplete
// For more info on why it was added, see https://github.com/mui/material-ui/pull/26228
export type CSSPseudos = MuiCSSPseudos;

// TODO v6 - check if we can drop the unknown, as it breaks the autocomplete
// For more info on why it was added, see https://github.com/mui/material-ui/pull/26228
export interface CSSOthersObject extends MuiCSSOthersObject {}
export type CSSPseudosForCSSObject = MuiCSSPseudosForCSSObject;

export interface ArrayCSSInterpolation extends MuiArrayCSSInterpolation {}
export interface CSSOthersObjectForCSSObject
  extends MuiCSSOthersObjectForCSSObject {}

/**
 * Omit variants as a key, because we have a special handling for it
 */
export interface CSSObject extends MuiCSSObject {}
export interface ComponentSelector extends MuiComponentSelector {}

export type Keyframes = MuiKeyframes;
export type Equal<A, B, T, F> = MuiEqual<A, B, T, F>;
export type InterpolationPrimitive = MuiInterpolationPrimitive;
export type CSSInterpolation = MuiCSSInterpolation;

export interface FunctionInterpolation<Props>
  extends MuiFunctionInterpolation<Props> {}
export interface ArrayInterpolation<Props>
  extends MuiArrayInterpolation<Props> {}

export type Interpolation<Props> = MuiInterpolation<Props>;

/** Same as StyledOptions but shouldForwardProp must be a type guard */
export interface FilteringStyledOptions<
  Props,
  ForwardedProps extends keyof Props = keyof Props,
> extends MuiFilteringStyledOptions<Props, ForwardedProps> {}

/**
 * @typeparam ComponentProps  Props which will be included when withComponent is called
 * @typeparam SpecificComponentProps  Props which will *not* be included when withComponent is called
 */
export interface CreateStyledComponent<
  ComponentProps extends {},
  SpecificComponentProps extends {} = {},
  JSXProps extends {} = {},
  T extends object = {},
> extends MuiCreateStyledComponent<
    ComponentProps,
    SpecificComponentProps,
    JSXProps,
    T
  > {}
