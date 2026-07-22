"use client";

import * as React from "react";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navHeaderSectionStyles } from "../../styles/NavigationBar/Nav/NavHeaderSection";

const NavHeaderSectionSlot = styled("div", {
  name: NavComponentName,
  slot: "headerSection",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.section, styles.headerSection];
  },
})<NavHeaderSectionSlotProps>(
  memoTheme(({ theme }) => navHeaderSectionStyles(theme)),
) as React.FC<NavHeaderSectionSlotProps>;

export interface NavHeaderSectionSlotPropsOverrides {}
export type NavHeaderSectionSlotProps = SlotProps<
  "div",
  NavHeaderSectionSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavHeaderSectionSlot;
