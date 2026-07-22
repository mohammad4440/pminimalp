"use client";

import * as React from "react";
import mergeClasses from "@/UI/utils/mergeClasses";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import { navItemElementStyles } from "../../styles/NavigationBar/NavItem/NavItemElement";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import composeClasses from "@/UI/utils/composeClasses";
import {
  NavItemComponentName,
  getNavItemUtilityClass,
  NavItemClasses,
  NavItemClassKey,
} from "./NavItem/navItemClasses";
import { memoTheme } from "@/UI/material/utils";

const NavItemElementRoot = styled("span", {
  name: NavItemComponentName,
  slot: "NavItemElement",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.element];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})(memoTheme(({ theme }) => navItemElementStyles()));

const useUtilityClasses = (
  classes: NavItemElementOwnProps["classes"],
): Required<NavItemElementOwnProps>["classes"] => {
  const slots = {
    element: ["element"],
  };

  return composeClasses<keyof Required<NavItemElementOwnProps>["classes"]>(
    slots,
    getNavItemUtilityClass,
    classes,
  );
};

const NavItemElement: OverridableComponent<NavItemElementTypeMap> =
  React.forwardRef((inProps, ref) => {
    const { children, component, ...props } = inProps;

    const classes = useUtilityClasses(props?.classes);

    return (
      <NavItemElementRoot
        {...props}
        as={component}
        className={mergeClasses([classes.element, props?.className])}
        ref={ref}
      >
        {children}
      </NavItemElementRoot>
    );
  }) as OverridableComponent<NavItemElementTypeMap>;

export interface NavItemElementOwnProps
  extends StyledComponentProps<keyof Pick<NavItemClasses, "element">> {}

export type NavItemElementTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & NavItemElementOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemElementProps<
  RootComponent extends
    React.ElementType = NavItemElementTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemElementTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemElement;
