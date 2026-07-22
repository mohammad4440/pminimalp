"use client";

import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import SwipeableDrawer, {
  SwipeableDrawerProps,
} from "@mui/material/SwipeableDrawer";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navSwipeableDrawerStyles } from "../../styles/NavigationBar/Nav/NavSwipeableDrawer";

const NavSwipeableDrawerSlot = styled(SwipeableDrawer, {
  name: NavComponentName,
  slot: "swipeableDrawer",
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.swipeableDrawer];
  },
})(memoTheme(({ theme }) => navSwipeableDrawerStyles(theme)));

export interface NavSwipeableDrawerSlotPropsOverrides {}
export type NavSwipeableDrawerSlotProps = SlotProps<
  React.ElementType<Partial<SwipeableDrawerProps>>,
  NavSwipeableDrawerSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavSwipeableDrawerSlot;
