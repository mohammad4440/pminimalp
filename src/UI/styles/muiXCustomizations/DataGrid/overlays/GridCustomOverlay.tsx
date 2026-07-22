"use client";

import {
  GridOverlay as MuiXGridOverlay,
  GridOverlayProps as MuiXGridOverlayProps,
} from "@mui/x-data-grid";
import styled from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import { vars } from "@mui/x-data-grid/internals";
import { TypographyProps } from "@mui/material/Typography";
import { SvgIconProps } from "@mui/material/SvgIcon";

export interface GridCustomOverlayProps extends MuiXGridOverlayProps {
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: {
    typography?: TypographyProps;
    icon?: SvgIconProps;
  };
}

export const GridCustomOverlay = styled(MuiXGridOverlay)(
  memoTheme(() => ({
    backgroundColor: "transparent",
    gap: `calc(0.5 * ${vars.spacingUnit})`,
    padding: `0px calc(3 * ${vars.spacingUnit})`,
  })),
) as React.FC<MuiXGridOverlayProps>;
