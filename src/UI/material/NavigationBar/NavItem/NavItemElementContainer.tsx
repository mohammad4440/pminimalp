"use client";

import * as React from "react";
import combineSxProps from "@/UI/utils/combineSxProps";
import mergeClasses from "@/UI/utils/mergeClasses";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import { navItemElementContainerStyles } from "../../styles/NavigationBar/NavItem/NavItemElementContainer";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import composeClasses from "@/UI/utils/composeClasses";
import { memoTheme } from "@/UI/material/utils";
import {
  NavItemComponentName,
  getNavItemUtilityClass,
  NavItemClasses,
  NavItemClassKey,
} from "./NavItem/navItemClasses";
import { NavItemDef } from "./NavItem/NavItem.types";

const NavItemElementContainerRoot = styled("span", {
  name: NavItemComponentName,
  slot: "NavItemElementContainerRoot",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.elementContainer];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})<Pick<NavItemElementContainerProps, "variant">>(
  memoTheme(({ theme }) => navItemElementContainerStyles(theme)),
);

const useUtilityClasses = (
  classes: NavItemElementContainerOwnProps["classes"],
): Required<NavItemElementContainerOwnProps>["classes"] => {
  const slots = {
    elementContainer: ["elementContainer"],
  };

  return composeClasses<
    keyof Required<NavItemElementContainerOwnProps>["classes"]
  >(slots, getNavItemUtilityClass, classes);
};

const NavItemElementContainer: OverridableComponent<NavItemElementContainerTypeMap> =
  React.forwardRef((inProps, ref) => {
    const {
      variant = "item",
      children,
      component,
      hideSubHeader = false,
      ...props
    } = inProps;

    const classes = useUtilityClasses(props?.classes);

    return hideSubHeader && variant === "header" ? null : (
      <NavItemElementContainerRoot
        className={mergeClasses([classes.elementContainer, props?.className])}
        {...props}
        as={component}
        variant={variant}
        sx={combineSxProps(props?.sx)}
        ref={ref}
      >
        {children}
      </NavItemElementContainerRoot>
    );
  }) as OverridableComponent<NavItemElementContainerTypeMap>;

export interface NavItemElementContainerOwnProps
  extends Pick<NavItemDef, "variant">,
    StyledComponentProps<keyof Pick<NavItemClasses, "elementContainer">> {
  /**
   * If it's true the component will not be rendered, if variant="header".
   * @default false
   */
  hideSubHeader?: boolean;
}

export type NavItemElementContainerTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & NavItemElementContainerOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemElementContainerProps<
  RootComponent extends
    React.ElementType = NavItemElementContainerTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemElementContainerTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemElementContainer;
