"use client";

import * as React from "react";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import useTheme from "@/UI/styles/useTheme";
import useMediaQuery from "@/UI/hooks/useMediaQuery";
import { navItemIconStyles } from "../../styles/NavigationBar/NavItem/NavItemIcon";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import composeClasses from "@/UI/utils/composeClasses";
import { memoTheme } from "@/UI/material/utils";
import navItemClasses, {
  NavItemComponentName,
  getNavItemUtilityClass,
  NavItemClasses,
  NavItemClassKey,
} from "./NavItem/navItemClasses";
import capitalize from "@/UI/utils/capitalize";
import { NavItemDef } from "./NavItem/NavItem.types";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";

const useUtilityClasses = (
  classes: NavItemIconOwnProps["classes"],
  position: NavItemIconOwnProps["position"] = "start",
): Required<NavItemIconOwnProps>["classes"] => {
  const slots = {
    icon: ["icon", `iconPosition${capitalize(position)}`],
  };

  return composeClasses<keyof Required<NavItemIconOwnProps>["classes"]>(
    slots,
    getNavItemUtilityClass,
    classes,
  );
};

const NavItemIconRoot = styled("span", {
  name: NavItemComponentName,
  slot: "NavItemIconRoot",
  overridesResolver: (
    props: NavItemIconOwnProps,
    styles: Record<NavItemClassKey, CSSInterpolation>,
  ) => {
    return [
      styles.icon,
      {
        [`&.${navItemClasses[`${props.position}Icon` as NavItemClassKey]}`]:
          styles[`${props.position}Icon` as NavItemClassKey],
      },
    ];
  },
  shouldForwardProp: (prop) =>
    shouldForwardProp<NavItemIconOwnProps>(prop, ["position"]),
})<NavItemIconOwnProps>(memoTheme(() => navItemIconStyles()));

const NavItemIcon: OverridableComponent<NavItemIconTypeMap> = React.forwardRef(
  (inProps, ref) => {
    const {
      children,
      rootComponent,
      disableIconOnDesktop = false,
      disableIconOnMobile = false,
      position = "start",
      ...props
    } = inProps;

    const classes = useUtilityClasses(props?.classes, position);

    const muiTheme = useTheme();
    const desktopMode = useMediaQuery(muiTheme.breakpoints.up("md"));
    const mobileMode = useMediaQuery(muiTheme.breakpoints.down("md"));

    const [ItemIcon, itemIconProps] = useSlotAndSlotProps({
      slot: rootComponent,
      additionalProps: props,
      elementType: NavItemIconRoot,
      defaultProps: {
        className: classes.icon,
        ref,
        position,
      },
    });

    return (disableIconOnDesktop && desktopMode) ||
      (disableIconOnMobile && mobileMode)
      ? null
      : children && <ItemIcon {...itemIconProps}>{children}</ItemIcon>;
  },
) as OverridableComponent<NavItemIconTypeMap>;

export interface NavItemIconOwnProps
  extends Pick<NavItemDef, "disableIconOnDesktop" | "disableIconOnMobile">,
    Pick<NavigationBarOwnProps, "density">,
    StyledComponentProps<keyof Pick<NavItemClasses, "icon">> {
  /**
   * The component that renders the root component.
   * @default "span"
   */
  rootComponent?: React.ElementType;
  /**
   * Position for icon.
   */
  position?: "start" | "end";
}

export type NavItemIconTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & NavItemIconOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemIconProps<
  RootComponent extends
    React.ElementType = NavItemIconTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemIconTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemIcon;
