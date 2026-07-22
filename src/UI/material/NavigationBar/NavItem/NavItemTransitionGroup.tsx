"use client";

import * as React from "react";
import Collapse, { CollapseProps } from "@mui/material/Collapse";
import Popper, { PopperProps } from "@mui/material/Popper";
import {
  navTransitionGroupCollapseRootStyles,
  navTransitionGroupPopperRootStyles,
  navTransitionGroupULStyles,
  navTransitionGroupPopperTransitionStyles,
} from "../../styles/NavigationBar/NavItem/NavItemTransitionGroup";
import Paper from "@mui/material/Paper";
import Grow, { GrowProps } from "@mui/material/Grow";
import {
  CreateSlotsAndSlotProps,
  memoTheme,
  SlotProps,
} from "@/UI/material/utils";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import navItemClasses, {
  NavItemComponentName,
  NavItemClassKey,
} from "./NavItem/navItemClasses";
import mergeClasses from "@/UI/utils/mergeClasses";
import { NavItemDef, NavItemDefOwnerState } from "./NavItem/NavItem.types";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";
import { UseNavItemExpansionState } from "../hooks/plugins/useNavItemExpansion";

const CollapseStyled = styled(Collapse, {
  name: NavItemComponentName,
  slot: "NavItemTransitionGroupCollapse",
  overridesResolver: (
    props: { ownerState: NavItemDefOwnerState },
    styles: Record<NavItemClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;
    return [
      styles.transitionGroup,
      ownerState.variant === "item"
        ? styles.itemsTransitionGroup
        : styles.headerTransitionGroup,
    ];
  },
})(memoTheme(({ theme }) => navTransitionGroupCollapseRootStyles(theme)));

const PopperStyled = styled(Popper, {
  name: NavItemComponentName,
  slot: "NavItemTransitionGroupPopper",
  overridesResolver: (
    props: { ownerState: NavItemDefOwnerState },
    styles: Record<NavItemClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;
    return [
      styles.transitionGroup,
      ownerState.variant === "item"
        ? styles.itemsTransitionGroup
        : styles.headerTransitionGroup,
    ];
  },
})(memoTheme(({ theme }) => navTransitionGroupPopperRootStyles(theme)));

export const NavItemTransitionGroupRootUL = styled("ul", {
  name: NavItemComponentName,
  slot: "NavItemTransitionGroupRootUL",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.root__ul];
  },
  shouldForwardProp: (prop) =>
    shouldForwardProp<NavItemTransitionGroupProps>(prop, [
      "orientation",
      "expansionMode",
      "variant",
    ]),
})(
  memoTheme(({ theme }) => navTransitionGroupULStyles(theme)),
) as OverridableComponent<NavItemTransitionGroupTypeMap>;

const PopperTransitionRoot = styled(Grow)(
  memoTheme(({ theme }) => navTransitionGroupPopperTransitionStyles(theme)),
);

// -----------------------------------------------------------

const NavItemTransitionGroup: OverridableComponent<NavItemTransitionGroupTypeMap> =
  React.forwardRef((inProps, ref) => {
    const {
      baseComponent,
      variant = "item",
      expansionMode = "collapse",
      orientation = "vertical",
      slotProps,
      slots,
      children,
      ...props
    } = inProps;

    const ownerState = {
      ...inProps,
      variant,
      expansionMode,
      orientation,
    } as NavItemTransitionGroupOwnerState;

    const [TransitionGroupRootUl, transitionGroupRootUlProps] =
      useSlotAndSlotProps({
        slot: baseComponent,
        additionalProps: props,
        elementType: NavItemTransitionGroupRootUL,
        defaultProps: {
          className: navItemClasses.root__ul,
          variant,
          orientation,
          expansionMode,
          ref,
        },
        ownerState,
      });

    const [PopperTransitionGroup, popperTransitionGroupProps] =
      useSlotAndSlotProps({
        slot: slots?.popperTransitionGroup,
        slotProps: slotProps?.popperTransitionGroup,
        elementType: PopperTransitionRoot,
        defaultProps: {
          unmountOnExit: true,
        } as never,
        ownerState,
      });

    const transitionGroupChildren = (
      <TransitionGroupRootUl {...transitionGroupRootUlProps}>
        {children}
      </TransitionGroupRootUl>
    );

    const popperChildren: PopperProps["children"] = ({ TransitionProps }) => {
      return (
        <PopperTransitionGroup
          {...TransitionProps}
          {...popperTransitionGroupProps}
        >
          <Paper className={navItemClasses.transitionGroupPaper}>
            {transitionGroupChildren}
          </Paper>
        </PopperTransitionGroup>
      );
    };

    const [TransitionGroupRoot, transitionGroupRootProps] = useSlotAndSlotProps(
      {
        slot:
          expansionMode === "collapse"
            ? slots?.rootCollapse
            : slots?.rootPopper,
        slotProps:
          expansionMode === "collapse"
            ? slotProps?.rootCollapse
            : slotProps?.rootPopper,
        elementType: expansionMode === "popper" ? PopperStyled : CollapseStyled,
        defaultProps: {
          className: mergeClasses([
            navItemClasses.transitionGroup,
            variant === "header"
              ? navItemClasses.headerTransitionGroup
              : navItemClasses.itemsTransitionGroup,
          ]),
          ...(expansionMode === "popper"
            ? {
                open: false,
                transition: true,
              }
            : {
                component: "div",
              }),
        },
        ownerState,
      },
    ) as [React.ElementType, React.ComponentProps<"div">];

    return (
      <TransitionGroupRoot {...transitionGroupRootProps}>
        {expansionMode === "popper" ? popperChildren : transitionGroupChildren}
      </TransitionGroupRoot>
    );
  }) as OverridableComponent<NavItemTransitionGroupTypeMap>;

export type NavItemTransitionGroupExpansionMode =
  UseNavItemExpansionState["expansion"]["mode"];

export interface NavItemTransitionGroupSlots {
  /**
   * The component that renders the root collapse slot, if `expansionMode="collapse"`.
   * @default Collapse
   */
  rootCollapse: React.ElementType;
  /**
   * The component that renders the root popper slot, if `expansionMode="popper"`.
   * @default Popper
   */
  rootPopper: React.ElementType;
  /**
   * The component that renders the transition group slot inside `Popper`.
   *
   * Note: This prop will only support, if `expansionMode="popper"` of NavItemTransitionGroup
   * @default Grow //@mui/material/Grow.
   */
  popperTransitionGroup: React.ElementType;
}

export interface NavItemTransitionGroupSlotProps {
  /**
   * Props forward to the root component, if `expansionMode="collapse"`.
   */
  rootCollapse: SlotProps<
    React.ElementType<typeof Collapse>,
    {},
    NavItemTransitionGroupOwnerState
  >;
  /**
   * Props forward to the root component, if `expansionMode="popper"`.
   */
  rootPopper: SlotProps<
    React.ElementType<typeof Popper>,
    {},
    NavItemTransitionGroupOwnerState
  >;
  /**
   * Props forward to the transition group inside `Popper`.
   *
   * Note: This prop will only support, if `expansionMode="popper"`.
   */
  popperTransitionGroup: SlotProps<
    React.ElementType<typeof Grow>,
    {},
    NavItemTransitionGroupOwnerState
  >;
}

export type NavItemTransitionGroupSlotsAndSlotProps = CreateSlotsAndSlotProps<
  NavItemTransitionGroupSlots,
  NavItemTransitionGroupSlotProps
>;

export interface NavItemTransitionGroupOwnProps
  extends NavItemTransitionGroupSlotsAndSlotProps,
    Pick<NavigationBarOwnProps, "orientation">,
    Pick<StyledComponentProps, "sx"> {
  variant?: NavItemDef["variant"];
  /**
   * Defines the type of transition group.
   * @default "collapse"
   */
  expansionMode?: NavItemTransitionGroupExpansionMode;
  /**
   * The component that renders the base `ul` component inside.
   * @default "ul"
   */
  baseComponent?: React.ElementType;
}

export interface NavItemTransitionGroupOwnerState
  extends NavItemTransitionGroupProps {}

export type NavItemTransitionGroupTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "ul",
> = {
  props: AdditionalProps & NavItemTransitionGroupOwnProps;
  defaultComponent: RootComponent;
};

export type NavItemTransitionGroupProps<
  RootComponent extends React.ElementType = "ul",
  AdditionalProps = {},
> = OverrideProps<
  NavItemTransitionGroupTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemTransitionGroup;
