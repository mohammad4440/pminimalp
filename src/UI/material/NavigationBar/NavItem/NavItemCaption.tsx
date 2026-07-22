"use client";

import * as React from "react";
import Tooltip from "@mui/material/Tooltip";
import { memoTheme } from "@/UI/material/utils";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import {
  getNavItemUtilityClass,
  NavItemClasses,
  NavItemClassKey,
  NavItemComponentName,
} from "./NavItem/navItemClasses";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import composeClasses from "@/UI/utils/composeClasses";
import { navItemCaptionStyles } from "../../styles/NavigationBar/NavItem/NavItemCaption";
import { NavItemDef } from "./NavItem/NavItem.types";

const useUtilityClasses = (
  classes: NavItemCaptionOwnProps["classes"],
): Required<NavItemCaptionOwnProps>["classes"] => {
  const slots = {
    caption: ["caption"],
  };

  return composeClasses<keyof Required<NavItemCaptionOwnProps>["classes"]>(
    slots,
    getNavItemUtilityClass,
    classes,
  );
};

const NavItemCaptionRoot = styled("span", {
  name: NavItemComponentName,
  slot: "NavItemCaption",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.caption];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})(memoTheme(({ theme }) => navItemCaptionStyles(theme)));

const NavItemCaption: OverridableComponent<NavItemCaptionTypeMap> =
  React.forwardRef((inProps, ref) => {
    const {
      children,
      disableCaptionTooltip = false,
      rootComponent,
      ...props
    } = inProps;

    const classes = useUtilityClasses(props?.classes);

    const [ItemCaption, itemCaptionProps] = useSlotAndSlotProps({
      slot: rootComponent,
      additionalProps: props,
      elementType: NavItemCaptionRoot,
      defaultProps: {
        className: classes.caption,
        ref,
      },
    });

    const renderCaption = (
      <ItemCaption {...itemCaptionProps}>{children}</ItemCaption>
    );

    return disableCaptionTooltip ? (
      renderCaption
    ) : (
      <Tooltip title={children}>{renderCaption}</Tooltip>
    );
  }) as OverridableComponent<NavItemCaptionTypeMap>;

export interface NavItemCaptionOwnProps
  extends Pick<NavItemDef, "disableCaptionTooltip">,
    StyledComponentProps<keyof Pick<NavItemClasses, "caption">> {
  /**
   * The component that renders the root component.
   * @default "span"
   */
  rootComponent?: React.ElementType;
}

export type NavItemCaptionTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & NavItemCaptionOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemCaptionProps<
  RootComponent extends
    React.ElementType = NavItemCaptionTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemCaptionTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;
export default NavItemCaption;
