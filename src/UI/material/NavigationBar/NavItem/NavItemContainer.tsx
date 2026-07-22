"use client";

import * as React from "react";
import ButtonBase, { ExtendButtonBaseTypeMap } from "@mui/material/ButtonBase";
import {
  navItemContainerRootStyles,
  navItemContainerLoadingWrapperStyles,
} from "../../styles/NavigationBar/NavItem/NavItemContainer";
import navItemClasses, {
  NavItemComponentName,
  NavItemClassKey,
} from "./NavItem/navItemClasses";
import Skeleton, { SkeletonProps } from "@mui/material/Skeleton";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import capitalize from "@/UI/utils/capitalize";
import { NavItemDef, NavItemDefOwnerState } from "./NavItem/NavItem.types";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";
import { NavItemTransitionGroupOwnProps } from "./NavItemTransitionGroup";
import {
  OverridableComponent,
  OverrideProps,
} from "../../OverridableComponent";

const NavItemContainerRoot = styled(ButtonBase, {
  name: NavItemComponentName,
  slot: "NavItemContainer",
  shouldForwardProp: (prop: string) =>
    shouldForwardProp<NavItemContainerOwnProps>(prop, [
      "activeColor",
      "subActiveColor",
      "orientation",
      "density",
      "expansionMode",
      "variant",
      "type",
    ]),
  overridesResolver: (
    props: { ownerState: NavItemDefOwnerState },
    styles: Record<NavItemClassKey, CSSInterpolation>,
  ) => {
    const {
      ownerState: { status, ...item },
    } = props;

    return [
      {
        [`&.${navItemClasses.item}`]: styles.item,
        [`&.${navItemClasses.header}`]: styles.header,

        [`&.${navItemClasses[`itemVariant${capitalize(item.variant)}` as NavItemClassKey]}`]:
          styles[`itemVariant${capitalize(item.variant)}` as NavItemClassKey],

        [`&.${navItemClasses[`itemType${capitalize(item.type)}` as NavItemClassKey]}`]:
          styles[`itemType${capitalize(item.type)}` as NavItemClassKey],
      },

      status.isActive && {
        [`&.${navItemClasses.active}`]: styles.active,
      },
      status.isSelected && {
        [`&.${navItemClasses.selected}`]: styles.selected,
      },
      status.isExpanded && {
        [`&.${navItemClasses.expanded}`]: styles.expanded,
      },
      status.isLoading && {
        [`&.${navItemClasses.loading}`]: styles.loading,
      },
      status.isDisabled && {
        [`&.${navItemClasses.disabled}`]: styles.disabled,
      },
    ];
  },
})<NavItemContainerOwnProps>(
  memoTheme(({ theme }) => navItemContainerRootStyles(theme)),
);

const LoadingWrapperRoot = styled(Skeleton, {
  name: NavItemComponentName,
  slot: "NavItemContainerLoadingWrapper",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.loadingWrapper];
  },
})(memoTheme(({ theme }) => navItemContainerLoadingWrapperStyles(theme)));

const NavItemContainer: OverridableComponent<NavItemContainerTypeMap> =
  React.forwardRef((inProps, ref) => {
    const {
      children,
      variant = "item",
      type = "root",
      loading = false,
      rootComponent,
      loadingIndicator,
      loadingIndicatorProps,
      hideSubHeader = false,
      activeColor = "primary",
      subActiveColor = "standard",
      expansionMode = "collapse",
      orientation = "vertical",
      density = "comfortable",
      ...props
    } = inProps;

    const [ItemContainer, itemContainerProps] = useSlotAndSlotProps({
      slot: rootComponent,
      additionalProps: props,
      elementType: NavItemContainerRoot,
      defaultProps: {
        component: "div",
        focusVisibleClassName: navItemClasses.focusVisible,
        activeColor,
        subActiveColor,
        expansionMode,
        orientation,
        density,
        variant,
        type,
        ref,
      } as Record<string, any>,
    });

    const [LoadingWrapper, loadingWrapperProps] = useSlotAndSlotProps({
      slot: loadingIndicator,
      slotProps: loadingIndicatorProps,
      elementType: LoadingWrapperRoot,
      defaultProps: {
        animation: "wave",
        variant: "rounded",
      },
    });

    return variant === "header" && hideSubHeader ? null : (
      <>
        <ItemContainer {...itemContainerProps}>{children}</ItemContainer>
        {loading && <LoadingWrapper {...loadingWrapperProps} />}
      </>
    );
  }) as OverridableComponent<NavItemContainerTypeMap>;

export interface NavItemContainerOwnProps
  extends Pick<NavItemDef, "variant" | "type" | "loading">,
    Pick<NavItemTransitionGroupOwnProps, "expansionMode">,
    Pick<
      NavigationBarOwnProps,
      "activeColor" | "subActiveColor" | "orientation" | "density"
    > {
  /**
   * The component that renders the root slot.
   * @default ButtonBase
   */
  rootComponent?: React.ElementType;
  /**
   * Element placed before the children if the button is in loading state.
   * @default <Skeleton animation="wave" variant="rounded" />
   */
  loadingIndicator?: React.ElementType;
  loadingIndicatorProps?: SkeletonProps;
  /**
   * If it's true the component will not be rendered, if variant="header".
   * @default false
   */
  hideSubHeader?: boolean;
}

export type NavItemContainerTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "button",
> = ExtendButtonBaseTypeMap<{
  props: AdditionalProps & NavItemContainerOwnProps;
  defaultComponent: RootComponent;
}>;

export type NavItemContainerProps<
  RootComponent extends React.ElementType = "button",
  AdditionalProps = {},
> = OverrideProps<
  NavItemContainerTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavItemContainer;
