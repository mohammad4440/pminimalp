"use client";

import * as React from "react";
import ContextError from "@/UI/utils/ContextError";
import { NavItemContainerOwnProps } from "../NavItem/NavItemContainer";
import { NavItemIconOwnProps } from "../NavItem/NavItemIcon";
import { NavItemCollapseIconOwnProps } from "../NavItem/NavItemCollapseIcon";
import { NavItemCaptionOwnProps } from "../NavItem/NavItemCaption";
import {
  NavItemTransitionGroupExpansionMode,
  NavItemTransitionGroupOwnProps,
} from "../NavItem/NavItemTransitionGroup";
import { SxProps } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import {
  NavItemDef,
  NavItemDefId,
  NavItemDefOwnerState,
} from "../NavItem/NavItem/NavItem.types";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";
import { NavItemElementContainerOwnProps } from "../NavItem";
import { NavItemContext } from "../contexts";

/**
 * for root ------------------------------------------------------
 */

export interface UseNavItemRootPropsMethodReturn {
  itemId: string;
  ref: React.Ref<HTMLLIElement | null>;
  component: React.ElementType;
  "data-selected"?: React.AriaAttributes["aria-selected"];
  "data-expanded"?: React.AriaAttributes["aria-selected"];
  "data-disabled"?: React.AriaAttributes["aria-selected"];
  "data-active"?: React.AriaAttributes["aria-selected"];
  "data-loading"?: React.AriaAttributes["aria-selected"];
  ownerState: NavItemDefOwnerState;
}
export type UseNavItemRootSlotProps<ExternalProps = {}> = ExternalProps &
  UseNavItemRootPropsMethodReturn;

// for item container -----------------------------------------------------------

export interface UseNavItemContainerPropsMethodReturn
  extends Omit<
    NavItemContainerOwnProps,
    "loadingIndicator" | "loadingIndicatorProps" | "rootComponent"
  > {
  disableRipple: boolean;
  target: React.AnchorHTMLAttributes<"a">["target"];
  href?: string;
  component: React.ElementType;
  className: string;
  onClick: (e: React.MouseEvent<any, MouseEvent>) => void;
  onMouseEnter: (e: React.MouseEvent<any, MouseEvent>) => void;
  onMouseLeave: (e: React.MouseEvent<any, MouseEvent>) => void;
  ownerState: NavItemDefOwnerState;
}

export type UseNavItemContainerSlotProps<ExternalProps = {}> = ExternalProps &
  UseNavItemContainerPropsMethodReturn;

// for nav item icon ------------------------------------------------------------

export interface UseNavItemIconPropsMethodReturn
  extends Omit<NavItemIconOwnProps, "classes" | "sx" | "rootComponent"> {
  className: string;
  children: React.ReactNode;
}

export type UseNavItemIconSlotProps<ExternalProps = {}> = ExternalProps &
  UseNavItemIconPropsMethodReturn;

// for nav item element container ---------------------------------------------

export interface UseNavItemElementContainerPropsMethodReturn
  extends Pick<NavItemDef, "variant">,
    Pick<NavigationBarOwnProps, "hideSubHeader">,
    Pick<NavItemElementContainerOwnProps, "sx"> {}

export type UseNavItemElementContainerSlotProps<ExternalProps = {}> =
  ExternalProps & Required<UseNavItemElementContainerPropsMethodReturn>;

// for nav item caption ------------------------------------------------------------

export interface UseNavItemCaptionPropsMethodReturn
  extends Omit<NavItemCaptionOwnProps, "classes" | "sx" | "rootComponent"> {
  children: React.ReactNode;
}

export type UseNavItemCaptionSlotProps<ExternalProps = {}> = ExternalProps &
  UseNavItemCaptionPropsMethodReturn;

// for collapse icon ------------------------------------------------------------

export interface UseNavItemCollapseIconPropsMethodReturn<>extends Pick<
    NavItemCollapseIconOwnProps,
    "expanded" | "expandable" | "rootComponent"
  > {
  sx: SxProps<Theme> | undefined;
}

export type UseNavItemCollapseIconSlotProps<ExternalProps = {}> =
  ExternalProps & UseNavItemCollapseIconPropsMethodReturn;

// for nav item transition group ------------------------------------------------
export type UseNavItemTransitionGroupMethodReturn = Pick<
  NavItemTransitionGroupOwnProps,
  "expansionMode" | "variant" | "slotProps"
> &
  Pick<NavigationBarOwnProps, "orientation"> & {
    "aria-multiselectable": React.AriaAttributes["aria-multiselectable"];
    className: string;
    children: React.ReactNode;
  };

export type UseNavItemTransitionGroupSlotProps<ExternalProps = {}> =
  ExternalProps & UseNavItemTransitionGroupMethodReturn;

/**
 * nav item all slotProps
 */
export interface UseNavItemReturnValue {
  /**
   * The itemId of each item.
   */
  itemId: NavItemDefId;
  /**
   * Resolver for the item root slot's props.
   * @param {ExternalProps} externalProps Additional props for the item root slot.
   * @returns {UseNavItemRootSlotProps<ExternalProps>} Props that should be spread on the item root slot.
   */
  getRootProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseNavItemRootSlotProps<ExternalProps>;
  /**
   * Resolver for the item container slot's props.
   * @param {ExternalProps} externalProps Additional props for the item container slot.
   * @returns {UseNavItemContainerSlotProps<ExternalProps>} Props that should be spread on the item container slot.
   */
  getItemContainerProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseNavItemContainerSlotProps<ExternalProps>;
  /**
   * Resolver for the item icon slot's props.
   * @param {"start" | "end"} position Defines the position.
   * @param {ExternalProps} externalProps Additional props for the item icon slot.
   * @returns {UseNavItemIconSlotProps<ExternalProps>} Props that should be spread on the item icon slot.
   */
  getItemIconProps: <ExternalProps extends Record<string, any> = {}>(
    position: "start" | "end",
    externalProps?: ExternalProps,
  ) => UseNavItemIconSlotProps<ExternalProps>;
  /**
   * Resolver for the item element container slot's props.
   * @param {ExternalProps} externalProps Additional props for the item element container slot.
   * @returns {UseNavItemCaptionSlotProps<ExternalProps>} Props that should be spread on the item element container slot.
   */
  getItemElementContainerProps: <
    ExternalProps extends Record<string, any> = {},
  >(
    externalProps?: ExternalProps,
  ) => UseNavItemElementContainerSlotProps<ExternalProps>;
  /**
   * Resolver for the item caption slot's props.
   * @param {ExternalProps} externalProps Additional props for the item caption slot.
   * @returns {UseNavItemCaptionSlotProps<ExternalProps>} Props that should be spread on the item caption slot.
   */
  getItemCaptionProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseNavItemCaptionSlotProps<ExternalProps>;
  /**
   * Resolver for the collapse icon slot's props.
   * @param {ExternalProps} externalProps Additional props for the item collapse slot.
   * @returns {UseNavItemCollapseIconSlotProps<ExternalProps>} Props that should be spread on the collapse icon slot.
   */
  getCollapseIconProps: <ExternalProps extends Record<string, any> = {}>(
    externalProps?: ExternalProps,
  ) => UseNavItemCollapseIconSlotProps<ExternalProps>;
  /**
   * Resolver for the item transition group slot's props.
   * @param {Group} groupType Defines the transitionGroup type.
   * @param {ExternalProps} externalProps Additional props for the item transition group slot.
   * @returns {UseNavItemTransitionGroupSlotProps<Group, ExternalProps>} Props that should be spread on the item transition group slot.
   */
  getTransitionGroupProps: <ExternalProps extends Record<string, any> = {}>(
    expansionMode?: NavItemTransitionGroupExpansionMode,
    externalProps?: ExternalProps,
  ) => UseNavItemTransitionGroupSlotProps<ExternalProps>;
}

/**
 * Custom hook to access slotProps methods of `NavItem` component.
 */
export function useNavItem(): UseNavItemReturnValue {
  const context = React.useContext(NavItemContext);
  if (context == null) {
    throw new ContextError("useNavItem", "NavItem");
  }

  return context as unknown as UseNavItemReturnValue;
}
