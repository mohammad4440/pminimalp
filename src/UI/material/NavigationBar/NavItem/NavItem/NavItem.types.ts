import * as React from "react";
import { NavItemRootProps } from "../NavItemRoot";
import { NavItemContainerProps } from "../NavItemContainer";
import { NavItemCaptionProps } from "../NavItemCaption";
import { NavItemIconProps } from "../NavItemIcon";
import { NavItemCollapseIconProps } from "../NavItemCollapseIcon";
import { NavItemElementContainerProps } from "../NavItemElementContainer";
import { NavItemElementProps } from "../NavItemElement";
import { NavItemCaptionIconProps } from "../NavItemCaptionIcon";
import { NavItemTransitionGroupProps } from "../NavItemTransitionGroup";
import { CreateSlotsAndSlotProps } from "@/UI/material/utils";
import {
  UseNavigationBarApiReturnValue,
  UseNavItemReturnValue,
} from "../../hooks";

type SlotProps<TProps, TOverrides> =
  | (TProps & TOverrides)
  | ((
      ownerState: NavItemDefOwnerState,
      contextValue: UseNavItemReturnValue,
      navApiRef: UseNavigationBarApiReturnValue,
    ) => TProps & TOverrides);

export interface NavItemDefSlotPropsRootOverrides {}
export interface NavItemDefSlotPropsItemOverrides {}
export interface NavItemDefSlotPropsHeaderOverrides {}
export interface NavItemDefSlotPropsCaptionOverrides {}
export interface NavItemDefSlotPropsCaptionIconOverrides {}
export interface NavItemDefSlotPropsStartIconOverrides {}
export interface NavItemDefSlotPropsEndIconOverrides {}
export interface NavItemDefSlotPropsElementContainerOverrides {}
export interface NavItemDefSlotPropsElementOverrides {}
export interface NavItemDefSlotPropsCollapseIconOverrides {}
export interface NavItemDefSlotPropsTransitionGroupOverrides {}

export type NavItemDefSlots = {
  /**
   * The component that renders the item root slot.
   * @default NavItemRoot
   */
  root: React.ElementType;
  /**
   * The component that renders the item slot, if the `variant="item"`.
   * @default NavItemContainer
   */
  item: React.ElementType;
  /**
   * The component that renders the header slot, if the `variant="header"`.
   * @default NavItemContainer
   */
  header: React.ElementType;
  /**
   * The component that renders the startIcon `icon` slot.
   * @default NavItemIcon
   */
  startIcon: React.ElementType;
  /**
   * The component that renders the endIcon `icon` slot.
   * @default NavItemIcon
   */
  endIcon: React.ElementType;
  /**
   * The component that renders the `elementContainer` slot.
   * @default NavItemElementContainer
   */
  elementContainer: React.ElementType;
  /**
   * The component that renders the `element` slot.
   * @default NavItemElement
   */
  element: React.ElementType;
  /**
   * The component that renders the `caption` slot.
   * @default NavItemCaption
   */
  caption: React.ElementType;
  /**
   * The component that renders the `caption` icon slot.
   * @default NavItemCaptionIcon
   */
  captionIcon: React.ElementType;
  /**
   * The component that renders the collapse icon slot.
   * @default NavItemCollapseIcon
   */
  collapseIcon: React.ElementType;
  /**
   * The component that renders the `transition` group slot.
   * @default NavItemTransitionGroup
   * /// The `NavItemTransitionGroup` supports both collapse and popper transitions.
   */
  transitionGroup: React.ElementType;
};
export type NavItemDefSlotProps = {
  /**
   * Props forwarded to the `NavItemRoot` component. By default, the available props are based on the `NavItemRoot` component.
   */
  root: SlotProps<NavItemRootProps, NavItemDefSlotPropsRootOverrides>;
  /**
   * Props forwarded to the `NavItemContainer` component, if the variant="item".
   */
  item: SlotProps<NavItemContainerProps, NavItemDefSlotPropsItemOverrides>;
  /**
   * Props forwarded to the `NavItemContainer` component, if the variant="header".
   */
  header: SlotProps<NavItemContainerProps, NavItemDefSlotPropsHeaderOverrides>;
  /**
   * Props forwarded to start `NavItemIcon` component. By default, the available props are based on the `NavItemIcon` component.
   */
  startIcon: SlotProps<NavItemIconProps, NavItemDefSlotPropsStartIconOverrides>;
  /**
   * Props forwarded to end `NavItemIcon` component. By default, the available props are based on the `NavItemIcon` component.
   */
  endIcon: SlotProps<NavItemIconProps, NavItemDefSlotPropsEndIconOverrides>;
  /**
   * Props forwarded to end `NavItemElementContainer` component. By default, the available props are based on the `NavItemElementContainer` component.
   */
  elementContainer: SlotProps<
    NavItemElementContainerProps,
    NavItemDefSlotPropsElementContainerOverrides
  >;
  /**
   * Props forwarded to end `NavItemElement` component. By default, the available props are based on the `NavItemElement` component.
   */
  element: SlotProps<NavItemElementProps, NavItemDefSlotPropsElementOverrides>;
  /**
   * Props forwarded to the `NavItemCaption` component. By default, the available props are based on the `NavItemCaption` component.
   */
  caption: SlotProps<NavItemCaptionProps, NavItemDefSlotPropsCaptionOverrides>;
  /**
   * Props forwarded to the `NavItemCaptionIcon` component. By default, the available props are based on the `NavItemCaptionIcon` component.
   */
  captionIcon: SlotProps<
    NavItemCaptionIconProps,
    NavItemDefSlotPropsCaptionIconOverrides
  >;
  /**
   * Props forwarded to the `NavItemCollapseIcon` component. By default, the available props are based on the `NavItemCollapseIcon` component.
   */
  collapseIcon: SlotProps<
    NavItemCollapseIconProps,
    NavItemDefSlotPropsCollapseIconOverrides
  >;
  /**
   * Props forwarded to transitionGroup root component. By default, the available props are based on the transitionGroup root component.
   */
  transitionGroup: SlotProps<
    NavItemTransitionGroupProps,
    NavItemDefSlotPropsTransitionGroupOverrides
  >;
};

export type NavItemDefSlotsAndSlotProps = CreateSlotsAndSlotProps<
  NavItemDefSlots,
  NavItemDefSlotProps
>;

/**
 * NavItemDefStatus use for nav item status props.
 */
export type NavItemDefStatus = {
  /**
   * The prop use for, if the item is `active`.
   */
  isActive: boolean;
  /**
   * The prop use for, if the item is `expanded`.
   */
  isExpanded: boolean;
  /**
   * The prop use for, if the item is `selected`.
   */
  isSelected: boolean;
  /**
   * The prop use for, if the item `component="a"` or has `href` prop.
   */
  isLink: boolean;
  /**
   * The prop use for, if the item is `disabled`.
   */
  isDisabled: boolean;
  /**
   * The prop use for, when the item is loading.
   */
  isLoading: boolean;
  /**
   * The prop use for, if the item has `external` href.
   */
  isExternal: boolean;
};

export type NavItemDefId = string;

/**
 * NavItem modal properties without children.
 */
export interface NavItemDefModelProperties extends NavItemDefSlotsAndSlotProps {
  /**
   * Defines the id of each item.
   * The id must be unique.
   */
  id: NavItemDefId;
  /**
   * Optional parentId if not provided it will be generated.
   *
   * The parentId use to know the parent item id.
   */
  parentId?: NavItemDefId;
  /**
   * Defines the variant of item.
   * @default "item"
   */
  variant?: "header" | "item";
  /**
   * Defines the type of item.
   * @default "root"
   * 
   * @example
   * 
   * ```ts
   * {
   *    id: "user",
        element: "User",
        href: "/user",
        startIcon: <User />,
        children: [
            {
              id: "user-profile",
              element: "Profile",
              href: "/profile",
              type: "sub", // defines type for sub items
            },
            {
              id: "user-cards",
              element: "Cards",
              href: "/cards",
              type: "sub", // defines type for sub items
            },
        ]
   * }
   */
  type?: "root" | "sub";

  /**
   * Defines an element.
   */
  element?: React.ReactNode;
  /**
   * Defines the href for element.
   *
   * Note: The href prop can be used to define the each parent href that don't need to repeat that href for children.
   * 
   * ```ts
   * {
   *    id: "user",
        element: "User",
        href: "/user", // define at the each children parent.
        startIcon: <User />,
        children: [
            {
              id: "user-profile",
              element: "Profile",
              href: "/profile", // the href will be: "/user/profile"
              type: "sub",
            },
            {
              id: "user-cards",
              element: "Cards",
              href: "/cards", // the href will be: "/user/cards"
              type: "sub",
            },
        ]
   * }
   */
  href?: string;
  /**
   * This prop use for external links.
   *
   * Defines the target property if the item has external `href`.
   *
   * @default "_blank"
   * @example href: "https://www.google.com"
   */
  externalTarget?: React.HTMLAttributeAnchorTarget;
  /**
   * Element placed before the element.
   */
  startIcon?: React.ReactNode;
  /**
   * Element placed after the element.
   */
  endIcon?: React.ReactNode;
  /**
   * Defines the caption at the bottom of element.
   */
  caption?: string;
  /**
   * If true, the item is active.
   * @default false
   */
  active?: boolean;
  /**
   * If true, the item is expanded if has children.
   * @default false
   */
  expanded?: boolean;
  /**
   * If true, the item is selected.
   *
   * @default false
   *
   * @description
   * This prop will only support if the item doesn't have children.
   */
  selected?: boolean;
  /**
   * If it's true, a loading overlay is displayed.
   * @default false
   */
  loading?: boolean;
  /**
   * If it's true, the item is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * The item root Ref `HTMLLIElement`.
   */
  ref?: React.RefObject<HTMLLIElement | null>;
  /**
   * Defines the component for item.
   * @default "div"
   */
  component?: React.ElementType;
  /**
   * The startIcon and endIcon will only disabled in desktop mode from (`md` to `xl`).
   * @default false
   */
  disableIconOnDesktop?: boolean;
  /**
   * The startIcon and endIcon will only disabled in mobile mode from (`xs` to `md`).
   * @default false
   */
  disableIconOnMobile?: boolean;
  /**
   * If it's true, the caption tooltip will be disabled, (on mouse hover).
   */
  disableCaptionTooltip?: boolean;
}

type ItemDef<R> = R & {
  children?: ItemDef<R>[];
};

/**
 * NavItemDef use for `NavigationBar` items.
 */
export type NavItemDef = ItemDef<NavItemDefModelProperties>;

export interface NavItemDefOwnerState extends Required<NavItemDef> {
  status: NavItemDefStatus;
}
