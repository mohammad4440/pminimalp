"use client";

import * as React from "react";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import Container, { ContainerProps } from "@mui/material/Container";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navMainContainerStyles } from "../../styles/NavigationBar/Nav/NavMainContainer";

const NavMainContainerSlot = styled(Container, {
  name: NavComponentName,
  slot: "mainContainer",
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.mainContainer];
  },
})(
  memoTheme(
    ({ theme }) => navMainContainerStyles(theme),
  ),
) as React.FC<NavMainContainerSlotProps>;

export interface NavMainContainerSlotPropsOverrides {}
export type NavMainContainerSlotProps = SlotProps<
  React.ElementType<ContainerProps>,
  NavMainContainerSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavMainContainerSlot;
