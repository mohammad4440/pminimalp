"use client";

import * as React from "react";
import { memoTheme } from "@/UI/material/utils";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import { navItemRootStyles } from "../../styles/NavigationBar/NavItem/NavItemRoot";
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
import mergeClasses from "@/UI/utils/mergeClasses";

const useUtilityClasses = (
  classes: NavItemRootOwnProps["classes"],
): Required<NavItemRootOwnProps>["classes"] => {
  const slots = {
    root: ["root"],
  };

  return composeClasses<keyof Required<NavItemRootOwnProps>["classes"]>(
    slots,
    getNavItemUtilityClass,
    classes,
  );
};

const NavItemRootStyled = styled("li", {
  name: NavItemComponentName,
  slot: "NavItemRoot",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.root];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})(memoTheme(() => navItemRootStyles()));

const NavItemRoot: OverridableComponent<NavItemRootTypeMap> = React.forwardRef(
  (inProps, ref) => {
    const { children, component, ...props } = inProps;
    const classes = useUtilityClasses(props?.classes);

    return (
      <NavItemRootStyled
        {...props}
        className={mergeClasses([classes.root, props?.className])}
        as={component}
        ref={ref}
      >
        {children}
      </NavItemRootStyled>
    );
  },
) as OverridableComponent<NavItemRootTypeMap>;

export interface NavItemRootOwnProps
  extends StyledComponentProps<keyof Pick<NavItemClasses, "root">> {}

export type NavItemRootTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "li",
> = {
  props: AdditionalProps & NavItemRootOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemRootProps<
  RootComponent extends
    React.ElementType = NavItemRootTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemRootTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemRoot;
