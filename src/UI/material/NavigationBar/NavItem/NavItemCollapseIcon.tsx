"use client";

import * as React from "react";
import { ArrowIosDownward, ArrowIosForward } from "@/UI/icons/minimal";
import { SvgIconProps } from "@mui/material/SvgIcon";
import { CreateSlotsAndSlotProps } from "@/UI/material/utils";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import { navItemCollapseIconStyles } from "../../styles/NavigationBar/NavItem/NavItemCollapseIcon";
import {
  getNavItemUtilityClass,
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

const NavItemCollapseIconRoot = styled("span", {
  name: NavItemComponentName,
  slot: "NavItemCollapseIcon",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.collapseIcon];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})(() => navItemCollapseIconStyles());

const useUtilityClasses = (
  classes: NavItemCollapseIconOwnProps["classes"],
): Required<NavItemCollapseIconOwnProps>["classes"] => {
  const slots = {
    collapseIcon: ["collapseIcon"],
  };

  return composeClasses<keyof Required<NavItemCollapseIconOwnProps>["classes"]>(
    slots,
    getNavItemUtilityClass,
    classes,
  );
};

const NavItemCollapseIcon: OverridableComponent<NavItemCollapseIconTypeMap> =
  React.forwardRef((inProps, ref) => {
    const {
      expanded = false,
      expandable = true,
      rootComponent,
      slots,
      slotProps,
      ...props
    } = inProps;

    const classes = useUtilityClasses(props?.classes);

    const ownerState = {
      expanded,
      expandable,
      rootComponent,
    };

    const [ItemCollapseIcon, itemCollapseIconProps] = useSlotAndSlotProps({
      slot: rootComponent,
      additionalProps: props,
      elementType: NavItemCollapseIconRoot,
      defaultProps: {
        className: classes.collapseIcon,
        ref,
      },
      // ownerState,
    });

    const [CollapseIcon, collapseIconProps] = useSlotAndSlotProps({
      slot: slots?.collapseIcon,
      slotProps: slotProps?.collapseIcon,
      elementType: ArrowIosDownward,
      defaultProps: {
        sx: { fontSize: "1rem" },
      },
      // ownerState,
    });

    const [ExpandIcon, expandIconProps] = useSlotAndSlotProps({
      slot: slots?.expandIcon,
      slotProps: slotProps?.expandIcon,
      elementType: ArrowIosForward,
      defaultProps: {
        sx: { fontSize: "1rem" },
      },
      // ownerState,
    });

    const renderIcon = expandable ? (
      expanded ? (
        <CollapseIcon {...collapseIconProps} />
      ) : (
        <ExpandIcon {...expandIconProps} />
      )
    ) : null;

    return (
      <ItemCollapseIcon {...itemCollapseIconProps}>
        {renderIcon}
      </ItemCollapseIcon>
    );
  }) as OverridableComponent<NavItemCollapseIconTypeMap>;

// props ---------------------------------------------------------------
export interface NavItemCollapseIconSlots {
  /**
   * The icon used to collapse the item.
   */
  collapseIcon?: React.ElementType;
  /**
   * The icon used to expand the item.
   */
  expandIcon?: React.ElementType;
}

export interface NavItemCollapseIconSlotProps {
  collapseIcon: SvgIconProps;
  expandIcon: SvgIconProps;
}

export type NavItemCollapseIconSlotsAndSlotProps = CreateSlotsAndSlotProps<
  NavItemCollapseIconSlots,
  NavItemCollapseIconSlotProps
>;

export interface NavItemCollapseIconOwnerState {
  /**
   * The component that renders the root component.
   * @default "span"
   */
  rootComponent?: React.ElementType;
  /**
   * If it's true, the icon is expanded.
   * @default false
   */
  expanded?: boolean;
  /**
   * If it's false, the expandable is disabled.
   * @default true
   */
  expandable?: boolean;
}

export interface NavItemCollapseIconOwnProps
  extends NavItemCollapseIconOwnerState,
    NavItemCollapseIconSlotsAndSlotProps,
    StyledComponentProps<"collapseIcon"> {}

export type NavItemCollapseIconTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & NavItemCollapseIconOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemCollapseIconProps<
  RootComponent extends
    React.ElementType = NavItemCollapseIconTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  NavItemCollapseIconTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemCollapseIcon;
