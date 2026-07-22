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
import { navMainStyles } from "../../styles/NavigationBar/Nav/NavMain";

const NavMainSlot = styled("main", {
  name: NavComponentName,
  slot: "main",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.main];
  },
})(memoTheme(() => navMainStyles())) as React.FC<NavMainSlotProps>;

export interface NavMainSlotPropsOverrides {}
export type NavMainSlotProps = SlotProps<
  "main",
  NavMainSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavMainSlot;
