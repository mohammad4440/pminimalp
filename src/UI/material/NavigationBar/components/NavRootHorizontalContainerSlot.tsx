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
import { navRootHorizontalContainerStyles } from "../../styles/NavigationBar/Nav/NavRootHorizontalContainer";

const NavRootHorizontalContainerSlot = styled("div", {
  name: NavComponentName,
  slot: "rootHorizontalContainer",
  shouldForwardProp: (prop) => shouldForwardProp(prop),
  overridesResolver: (
    props: { ownerState: Required<NavigationBarOwnerState> },
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;

    return [
      styles.rootHorizontalContainer,
      styles[
        `density${capitalize(ownerState.density)}` as NavigationBarClassKey
      ],
      styles[
        `orientation${capitalize(ownerState.orientation)}` as NavigationBarClassKey
      ],
    ];
  },
})(
  memoTheme(() => navRootHorizontalContainerStyles()),
) as React.FC<NavRootHorizontalContainerSlotProps>;

export interface NavRootHorizontalContainerSlotPropsOverrides {}
export type NavRootHorizontalContainerSlotProps = SlotProps<
  "div",
  NavRootHorizontalContainerSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavRootHorizontalContainerSlot;
