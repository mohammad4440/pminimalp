import * as React from "react";
import { Theme } from "@/UI/styles/theme";
import { CreateSlotsAndSlotProps, SlotProps } from "@/UI/material/utils";
import { NavClasses } from "./navClasses";
import { NavTreeItemProps } from "../NavItem/NavTreeItem/NavTreeItem";
import { NavigationTreeViewProps } from "../components/NavigationTreeView";
import { NavRootSlotProps } from "../components/NavRootSlot";
import { NavRootHorizontalContainerSlotProps } from "../components/NavRootHorizontalContainerSlot";
import { NavRootNavSlotProps } from "../components/NavRootNavSlot";
import { NavLayoutSlotProps } from "../components/NavLayoutSlot";
import { NavMainSlotProps } from "../components/NavMainSlot";
import { NavMainContainerSlotProps } from "../components/NavMainContainerSlot";
import { NavHeaderSectionSlotProps } from "../components/NavHeaderSectionSlot";
import { NavFooterSectionSlotProps } from "../components/NavFooterSectionSlot";
import { NavSwipeableDrawerSlotProps } from "../components/NavSwipeableDrawerSlot";
import { NavToggleDensityButtonSlotProps } from "../components/NavToggleDensityButtonSlot";
import { NavItemDef, NavItemDefStatus } from "../NavItem/NavItem/NavItem.types";
import { NavInitialStateCommunity } from "../store";
import { UseNavItemReturnValue } from "../hooks/useNavItem";
import { NavPluginsParams } from "./NavigationBar.plugins";
import { NavEventListener } from "./navigationBarEvents";
import { NavCSSVariablesInterface } from "./cssVariables";

export type NavOrientation = "horizontal" | "vertical";
export type NavDensity = "compact" | "standard" | "comfortable";
type CSSVariablesWithExternal = {
  light?: Partial<NavCSSVariablesInterface> & Record<string, string | number>;
  dark?: Partial<NavCSSVariablesInterface> & Record<string, string | number>;
};

export type NavigationBarSlots = {
  /**
   * The component that renders the `root` slot.
   * @default NavRootSlot => "div"
   */
  root: React.ElementType;
  /**
   * The component that renders the `rootHorizontalContainer` slot, if `orientation="horizontal"`.
   * @default NavRootHorizontalContainerSlot => "div"
   */
  rootHorizontalContainer: React.ElementType;
  /**
   * The component that renders the `rootNav` slot.
   * @default NavRootNavSlot => "div"
   */
  rootNav: React.ElementType;
  /**
   * The component that renders the `layout` slot.
   * @default NavLayoutSlot => "div"
   */
  layout: React.ElementType;
  /**
   * The component that renders the `main` slot.
   * @default NavMainSlot => "main"
   */
  main: React.ElementType;
  /**
   * The component that renders the `mainContainer` slot, where children is rendered.
   * @default NavMainContainerSlot => Container
   */
  mainContainer: React.ElementType;
  /**
   * The component that renders the TreeView slot.
   * @default NavigationTreeView
   */
  treeView: React.JSXElementConstructor<NavigationTreeViewProps>;
  /**
   * The component that renders the treeItem slot.
   * @default NavTreeItem
   */
  treeItem: React.JSXElementConstructor<NavTreeItemProps>;
  /**
   * The component that renders the toggleDensityButton slot.
   * @default IconButton
   */
  toggleDensityButton: React.ElementType;
  /**
   * The component that renders the headerSection slot.
   * @default "div"
   */
  headerSection: React.ElementType;
  /**
   * The component that renders the footerSection slot.
   * @default "div"
   */
  footerSection: React.ElementType;
  /**
   * The component that renders the SwipeableDrawer slot.
   * @default SwipeableDrawer
   */
  swipeableDrawer: React.ElementType;
};

export type NavigationBarSlotProps = {
  /**
   * Props forwarded to the `root` component. By default, the available props are based on the `root` component.
   */
  root: NavRootSlotProps;
  /**
   * Props forwarded to the `rootHorizontalContainer` component, if `orientation="horizontal"`. By default, the available props are based on the `rootHorizontalContainer` component.
   */
  rootHorizontalContainer: NavRootHorizontalContainerSlotProps;
  /**
   * Props forwarded to the `rootNav` component. By default, the available props are based on the `rootNav` component.
   */
  rootNav: NavRootNavSlotProps;
  /**
   * Props forwarded to the `layout` component. By default, the available props are based on the `layout` component.
   */
  layout: NavLayoutSlotProps;
  /**
   * Props forwarded to the `main` component. By default, the available props are based on the `main` component.
   */
  main: NavMainSlotProps;
  /**
   * Props forwarded to the `mainContainer` component, where children is rendered. By default, the available props are based on the `mainContainer` component.
   */
  mainContainer: NavMainContainerSlotProps;
  /**
   * Props forwarded to the `NavigationTreeView` component. By default, the available props are based on the `NavigationTreeView` component.
   */
  treeView: SlotProps<
    React.ElementType<NavigationTreeViewProps>,
    {},
    NavigationBarOwnerState
  >;
  /**
   * Props forwarded to `NavTreeItem` root component. By default, the available props are based on the `NavTreeItem` component.
   *
   * This prop is looped for all navItems.
   *
   * @param {NavItemDef} item - Get properties of each item.
   * @param {NavItemDefStatus} status - Get status of each item.
   * @param {UseNavItemReturnValue} contextValue - Get the `useNavItem` contextValue.
   * @param {NavigationBarOwnerState} ownerState - Get ownerState of NavigationBar.
   */
  treeItem:
    | Omit<NavTreeItemProps, "itemId">
    | ((
        item: NavItemDef,
        status: NavItemDefStatus,
        contextValue: UseNavItemReturnValue,
        ownerState: NavigationBarOwnerState,
      ) => Omit<NavTreeItemProps, "itemId">);
  /**
   * Props forwarded to the navigationBar headerSection component. By default, the available props are based on the headerSection component.
   */
  headerSection: NavHeaderSectionSlotProps;
  /**
   * Props forwarded to the navigationBar end footerSection. By default, the available props are based on the end footerSection.
   */
  footerSection: NavFooterSectionSlotProps;
  /**
   * Props forwarded to the navigationBar toggleDensityButton component. By default, the available props are based on the toggleDensityButton component.
   */
  toggleDensityButton: NavToggleDensityButtonSlotProps;
  /**
   * Props forwarded to the `SwipeableDrawer` component. By default, the available props are based on the end `SwipeableDrawer` component.
   */
  swipeableDrawer: NavSwipeableDrawerSlotProps;
};

export type NavigationBarSlotsAndSlotProps = CreateSlotsAndSlotProps<
  NavigationBarSlots,
  NavigationBarSlotProps
>;

export interface NavigationBarControllableProps {
  /**
   * Defines the orientation of NavigationBar component.
   * @default "vertical"
   */
  orientation?: NavOrientation;
  /**
   * Callback fired when the orientation changes.
   * @param {NavOrientation} orientation New orientation value.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onOrientationChange?: NavEventListener<"orientationChange">;
  /**
   * Sets the density of the NavigationBar.
   * @default "comfortable"
   */
  density?: NavDensity;
  /**
   * Callback fired when the density changes.
   * @param {NavDensity} density New density value.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onDensityChange?: NavEventListener<"densityChange">;
  /**
   * If it's true, the sub headers will not be rendered.
   * @default false
   */
  hideSubHeader?: boolean;
  /**
   * Callback fired when the hideSubHeader changes.
   * @param {boolean} hideSubHeader New hideSubHeader value.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onHideSubHeaderChange?: NavEventListener<"hideSubHeaderChange">;
}

export interface NavigationBarOwnProps
  extends NavigationBarControllableProps,
    NavigationBarSlotsAndSlotProps,
    NavPluginsParams {
  /**
   * The initial state of the NavigationBar.
   *
   * The data in it will be set in the state on initialization but will not be controlled.
   *
   * If one of the data in `initialState` is also being controlled, then the control state wins.
   */
  initialState?: NavInitialStateCommunity;
  /**
   * Defines the css variables for NavigationBar or override the prev variables.
   */
  cssVariables?:
    | CSSVariablesWithExternal
    | ((theme: Theme) => CSSVariablesWithExternal);
  /**
   * The headerContainer renders at the top-right of NavigationBar component, if orientation="vertical".
   * otherwise it renders at the top level.
   */
  headerContainer?: React.ReactNode;
  /**
   * Defines the headerSection at the start.
   */
  headerSection?: React.ReactNode;
  /**
   * Defines the footerSection at the end.
   */
  footerSection?: React.ReactNode;
  /**
   * Override or extend the styles applied to the component.
   */
  classes?: Partial<NavClasses>;
  /**
   * The `usePathname` hook to support the current path.
   * it must be provided.
   *
   * @example - 1
   * ```tsx
   * // for next router or navigation:
   * import { usePathname } from "next/navigation";
   * <NavigationBar usePathname={usePathname} />
   * ```
   *
   * @example - 2
   * ```tsx
   * // for react router dom.
   * import { useLocation } from "react-router-dom";
   * <NavigationBar usePathname={() => useLocation().pathName} />
   */
  usePathname: () => string;
  /**
   * Sets the default mobileMode query.
   *
   * @param theme - The mui theme.
   * @default (theme) => theme.breakpoints.down("lg")
   */
  mobileModeQuery?: (theme: Theme) => string;
  children?: React.ReactNode;
  /**
   * If it's true, the default mobile operations will be disabled on mobile.
   *
   * By default the `NavigationBar` component automatically performs the following operations on mobile mode.
   *
   * - The orientation will be `vertical` if not controlled.
   * - The density will be `comfortable` if not controlled.
   * - The hideSubHeader will be `false` if not controlled.
   *
   * These operations will be disabled, if it's `true`.
   * @default false
   */
  disableAutoOperationsOnMobileMode?: boolean;
}

export interface NavigationBarProps extends NavigationBarOwnProps {}
export interface NavigationBarOwnerState extends NavigationBarProps {}
