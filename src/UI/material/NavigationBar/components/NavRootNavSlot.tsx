"use client";

import * as React from "react";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { memoTheme, SlotProps } from "@/UI/material/utils";
import capitalize from "@/UI/utils/capitalize";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navRootNavStyles } from "../../styles/NavigationBar/Nav/NavRootNav";

const NavRootNavSlot = styled("div", {
  name: NavComponentName,
  slot: "rootNav",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    props: { ownerState: Required<NavigationBarOwnerState> },
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;

    return [
      styles.rootNav,
      styles[
        `density${capitalize(ownerState.density)}` as NavigationBarClassKey
      ],
      styles[
        `orientation${capitalize(ownerState.orientation)}` as NavigationBarClassKey
      ],
    ];
  },
})<NavRootNavSlotProps>(
  memoTheme(({ theme }) => navRootNavStyles(theme)),
) as React.FC<NavRootNavSlotProps>;

export interface NavRootNavSlotPropsOverrides {}
export type NavRootNavSlotProps = SlotProps<
  "div",
  NavRootNavSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavRootNavSlot;
