"use client";

import * as React from "react";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navRootStyles } from "../../styles/NavigationBar/Nav/NavRoot";

const NavRootSlot = styled("div", {
  name: NavComponentName,
  slot: "root",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    props: { ownerState: Required<NavigationBarOwnerState> },
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;

    return [
      styles.root,
      ownerState.hideSubHeader && styles["hideSubHeader"],
      ownerState.disableAutoOperationsOnMobileMode &&
        styles["disableAutoOperationsOnMobileMode"],
    ];
  },
})<NavRootSlotProps>(
  memoTheme(({ theme }) => navRootStyles(theme)),
) as React.FC<NavRootSlotProps>;

export interface NavRootSlotPropsOverrides {}
export type NavRootSlotProps = SlotProps<
  "div",
  NavRootSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavRootSlot;
