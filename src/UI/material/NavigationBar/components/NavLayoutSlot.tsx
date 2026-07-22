"use client";

import * as React from "react";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navLayoutStyles } from "../../styles/NavigationBar/Nav/NavLayout";

const NavLayoutSlot = styled("div", {
  name: NavComponentName,
  slot: "layout",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.layout];
  },
})<NavLayoutSlotProps>(
  memoTheme(({ theme }) => navLayoutStyles(theme)),
) as React.FC<NavLayoutSlotProps>;

export interface NavLayoutSlotPropsOverrides {}
export type NavLayoutSlotProps = SlotProps<
  "div",
  NavLayoutSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavLayoutSlot;
