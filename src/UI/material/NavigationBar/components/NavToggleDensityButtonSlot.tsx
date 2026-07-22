"use client";

import * as React from "react";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import {
  ExtractSlotPropsWithoutOwnerState,
  memoTheme,
  SlotProps,
} from "@/UI/material/utils";
import IconButton, { IconButtonProps } from "@mui/material/IconButton";
import {
  NavComponentName,
  NavigationBarClassKey,
} from "../Navigation/navClasses";
import { NavigationBarOwnerState } from "../Navigation/NavigationBar.types";
import { navToggleDensityButtonStyles } from "../../styles/NavigationBar/Nav/NavToggleDensityButton";
import { ArrowIosBack, ArrowIosForward } from "@/UI/icons/minimal";
import mergeClasses from "@/UI/utils/mergeClasses";
import { useNavigationBarApi } from "../hooks/useNavigationBarApi";
import useNavRootProps from "../hooks/core/useNavRootProps";
import useNavState from "../hooks/core/useNavState";

const ToggleDensityButtonRoot = styled(IconButton, {
  name: NavComponentName,
  slot: "toggleDensityButton",
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.toggleDensityButton];
  },
})(memoTheme(({ theme }) => navToggleDensityButtonStyles(theme))) as React.FC<
  ExtractSlotPropsWithoutOwnerState<NavToggleDensityButtonSlotProps>
>;

const NavToggleDensityButtonSlot = (
  props: ExtractSlotPropsWithoutOwnerState<NavToggleDensityButtonSlotProps>,
) => {
  const navApiRef = useNavigationBarApi();
  const classes = useNavRootProps("classes");
  const density = useNavState("density");

  const {
    densityCompactIcon = <ArrowIosForward fontSize="small" />,
    densityComfortableIcon = <ArrowIosBack fontSize="small" />,
    ...other
  } = props;

  return (
    <ToggleDensityButtonRoot
      size={"small"}
      onClick={() => {
        navApiRef.current.setDensity((prev) =>
          prev === "compact" ? "comfortable" : "compact",
        );
        navApiRef.current.setHideSubHeader((prev) => !prev);
      }}
      {...other}
      className={mergeClasses([classes.toggleDensityButton, props?.className])}
    >
      {density === "compact" ? densityCompactIcon : densityComfortableIcon}
    </ToggleDensityButtonRoot>
  );
};

export interface NavToggleDensityButtonSlotPropsOverrides {}
export interface NavToggleDensityButtonOwnProps {
  /**
   * Defines the compact density icon.
   * @default <ArrowIosForward />
   */
  densityCompactIcon?: React.ReactNode;
  /**
   * Defines the compact comfortable icon.
   * @default <ArrowIosBack />
   */
  densityComfortableIcon?: React.ReactNode;
}
export type NavToggleDensityButtonSlotProps = SlotProps<
  React.ElementType<IconButtonProps>,
  NavToggleDensityButtonOwnProps & NavToggleDensityButtonSlotPropsOverrides,
  NavigationBarOwnerState
>;

export default NavToggleDensityButtonSlot;
