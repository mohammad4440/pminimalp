"use client";

import { DefaultTheme } from "@mui/system";
import MuicreateStyled, {
  MUIStyledCommonProps as MuiMUIStyledCommonProps,
  MuiStyledOptions as MuiMuiStyledOptions,
  CreateMUIStyled as MuiCreateMUIStyled,
} from "@mui/system/createStyled";
import styleFunctionSx from "@mui/system/styleFunctionSx";
import { Theme } from "../theme";
import { SxProps } from "./styleFunctionSx";

export interface MUIStyledCommonProps extends MuiMUIStyledCommonProps {}
export interface MuiStyledOptions extends MuiMuiStyledOptions {}

export type ClassNameMap<ClassKey extends string = string> = Record<
  ClassKey,
  string
>;
export interface StyledComponentProps<ClassKey extends string = string> {
  /**
   * Override or extend the styles applied to the component.
   */
  classes?: Partial<ClassNameMap<ClassKey>>;
  /**
   * The system prop that allows defining system overrides as well as additional CSS styles.
   */
  sx?: SxProps<Theme>;
}

export type CreateMUIStyled<Theme extends object = DefaultTheme> =
  MuiCreateMUIStyled<Theme>;

export function createStyled<Theme extends object = DefaultTheme>(options?: {
  themeId?: string;
  defaultTheme?: Theme;
  rootShouldForwardProp?: (prop: PropertyKey) => boolean;
  slotShouldForwardProp?: (prop: PropertyKey) => boolean;
  styleFunctionSx?: typeof styleFunctionSx;
}): CreateMUIStyled<Theme> {
  return MuicreateStyled(options);
}
