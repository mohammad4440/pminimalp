"use client";

import * as React from "react";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationTreeViewOwnerState } from "./NavigationTreeView";
import { NavigationBarOwnProps } from "../Navigation";
import { navFooterSectionStyles } from "../../styles/NavigationBar/Nav/NavFooterSection";

const NavFooterSectionSlot = styled("div", {
  name: NavComponentName,
  slot: "footerSection",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.section, styles.footerSection];
  },
})<NavFooterSectionSlotProps>(
  memoTheme(({ theme }) => navFooterSectionStyles(theme)),
) as React.FC<NavFooterSectionSlotProps>;

export interface NavFooterSectionSlotPropsOverrides {}
export type NavFooterSectionSlotProps = SlotProps<
  "div",
  Pick<NavigationBarOwnProps, "density"> & NavFooterSectionSlotPropsOverrides,
  NavigationTreeViewOwnerState
>;

export default NavFooterSectionSlot;
