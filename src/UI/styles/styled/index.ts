"use client";

import { Theme } from "../theme";
import { CreateMUIStyled } from "./createStyled";
import { styled as MuiStyled } from "@mui/material/styles";

export * from "./createStyled";
export * from "./styled-engine";
export * from "./styleFunctionSx";

/**
 * Custom styled utility that has a default MUI theme.
 * @param tag HTML tag or component that should serve as base.
 * @param options Styled options for the created component.
 * @returns React component that has styles attached to it.
 */
const styled: CreateMUIStyled<Theme> = MuiStyled;

export default styled;
