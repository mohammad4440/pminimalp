import {
  navActiveItemSelector,
  navActiveItemsRootStateSelector,
  navActiveItemStateSelector,
  navExternalLinkedItemSelector,
  navIsLinkItemSelector,
} from "./useNavItemActive.selectors";
import {
  NavItemDefId,
  NavItemDef,
} from "../../../NavItem/NavItem/NavItem.types";
import { navItemModelSelector } from "../useNavItems";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import {
  InstanceUpdater,
  NavigationBarPlugin,
  NavigationBarPluginSignature,
  useNavPluginSelector,
} from "../plugin";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import React from "react";
import { useNavApiMethod } from "../../utils/useNavApiMethod";
import { ComponentColorKey } from "@/UI/styles/theme";
import { OverridableStringUnion } from "@/UI/material/utils";
import { NavEventListener } from "../../../Navigation";

/**
 * The active item plugin to support the nav item active item.
 *
 * @param store - The NavigationTreeView store.
 * @returns Active item publicAPIs and instance.
 */
const useNavItemActive: NavigationBarPlugin<UseNavItemActiveSignature> = ({
  params,
  navApiRef,
}) => {
  navApiRef.current.registerControlState({
    changeEvent: "activeChange",
    stateId: "active",
    stateSelector: navActiveItemsRootStateSelector,
    propModel: params.activeItems,
    propOnChange: params.onActiveChange,
  });

  const getItemActiveState = ((itemId, hardSelector) => {
    const selector =
      typeof itemId === "string"
        ? navActiveItemStateSelector
        : navActiveItemsRootStateSelector;

    return useNavPluginSelector(navApiRef, selector, itemId, hardSelector);
  }) as UseNavItemActiveApiMethods["getItemActiveState"];

  const getItemActive: UseNavItemActiveApiMethods["getItemActive"] = (
    itemId,
    hardSelector,
  ) => {
    return useNavPluginSelector(
      navApiRef,
      navActiveItemSelector,
      itemId,
      hardSelector,
    );
  };

  const getItemIsLink: UseNavItemActiveApiMethods["getItemIsLink"] = (
    itemId,
    hardSelector,
  ) => {
    return useNavPluginSelector(
      navApiRef,
      navIsLinkItemSelector,
      itemId,
      hardSelector,
    );
  };

  const getItemExternal: UseNavItemActiveApiMethods["getItemExternal"] = (
    itemId,
    hardSelector,
  ) => {
    return useNavPluginSelector(
      navApiRef,
      navExternalLinkedItemSelector,
      itemId,
      hardSelector,
    );
  };

  /* instance ----------------------------------- */
  const setActiveState: UseNavItemActiveApiMethods["setActiveState"] =
    React.useCallback(
      (activeState) => {
        const currentState = navActiveItemsRootStateSelector(navApiRef);

        if (currentState !== activeState) {
          navApiRef.current.setState((state) => {
            state.treeView.active = activeState;
          }, "activeChange");
        }
      },
      [navApiRef],
    );

  const setItemActive: UseNavItemActiveApiMethods["setItemActive"] =
    React.useCallback(
      (itemId, updater, event = null as unknown as React.SyntheticEvent) => {
        const item = navItemModelSelector(navApiRef, itemId);

        if (itemId) {
          navApiRef.current.setState((state) => {
            const prevState = state.treeView.active;
            const newState = resolveMaybeFn(updater, prevState.has(itemId));
            const isActive =
              newState !== undefined ? newState : !prevState.has(itemId);

            if (isActive) {
              state.treeView.active.add(itemId);
            } else {
              state.treeView.active.delete(itemId);
            }

            params.onItemActiveChange(item, isActive, event);
          }, "activeChange");
        }
      },
      [navApiRef, params.onItemActiveChange],
    );

  const setItemsActiveRange: UseNavItemActiveApiMethods["setItemsActiveRange"] =
    React.useCallback(
      (activeRange) => {
        if (!activeRange) {
          const range = {} as Record<NavItemDefId, boolean>;
          const itemsModel = navItemModelSelector(navApiRef);

          Object.keys(itemsModel).forEach((itemId) => {
            range[itemId] = true;
          });
          activeRange = range;
        }

        Object.keys(activeRange).forEach((itemId) => {
          const forceState = activeRange[itemId];
          setItemActive(
            itemId,
            typeof forceState === "boolean" ? forceState : true,
          );
        });
      },
      [setItemActive],
    );

  useNavApiMethod(navApiRef, {
    getItemActiveState,
    getItemActive,
    getItemIsLink,
    getItemExternal,
    /** ------------- */
    setActiveState,
    setItemActive,
    setItemsActiveRange,
  });

  useEnhancedEffect(() => {
    if (params.activeItems !== undefined) {
      navApiRef.current.setActiveState(params.activeItems);
    }
  }, [navApiRef, params.activeItems]);
};

useNavItemActive.getDefaultizedParams = {
  activeColor: "primary",
  subActiveColor: "standard",
  disableAutoExpandActiveItems: false,
  disableAutoUnExpandUnActiveItems: false,
};
useNavItemActive.initializeState = (params, props) => ({
  active: props.initialState?.active ?? params.activeItems ?? new Set(),
});
useNavItemActive.params = {
  activeItems: true,
  activeColor: true,
  subActiveColor: true,
  disableAutoExpandActiveItems: true,
  disableAutoUnExpandUnActiveItems: true,
  onActiveChange: true,
  onItemActiveChange: true,
};

type ActiveState = UseNavItemActiveState["active"];

export interface UseNavItemActiveApiMethods {
  /**
   * Get the active item state with the given id.
   * To get the root active items, pass `null` as the `id`.
   * @param itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The active item with given id, or items.
   */
  getItemActiveState: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends string ? boolean : ActiveState;
  /**
   * Get the exact isActive, item with the given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns `true` if item is isActive, `false` otherwise.
   */
  getItemActive: (itemId: NavItemDefId, hardSelector?: boolean) => boolean;
  /**
   * Get the item that is isLink, with the given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns `true` if item is isLink, `false` otherwise.
   */
  getItemIsLink: (itemId: NavItemDefId, hardSelector?: boolean) => boolean;
  /**
   * Get the item that has external href, with the given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns `true` if item has external href, `false` otherwise.
   */
  getItemExternal: (itemId: NavItemDefId, hardSelector?: boolean) => boolean;
  /**
   * Sets the new activeState.
   * @param {UseNavItemActiveState["active"]} activeState - The new activeState.
   */
  setActiveState: (activeState: UseNavItemActiveState["active"]) => void;
  /**
   * Sets active or unActive of an item.
   *
   * @param {NavItemDefId} itemId - The id of item.
   * @param {InstanceUpdater<boolean>} updater - Optional override updater method to active or unActive.
   * @param {React.SyntheticEvent} event The DOM event that triggered the change.
   */
  setItemActive: (
    itemId: NavItemDefId,
    updater?: InstanceUpdater<boolean>,
    event?: React.SyntheticEvent,
  ) => void;
  /**
   * Sets active or unActive for multiple items.
   * To active all items, pass `null` as the `activeRange`.
   * @param {Record<NavItemDefId, boolean> | null} activeRange - The activeRange object.
   */
  setItemsActiveRange: (
    activeRange: Record<NavItemDefId, boolean> | null,
  ) => void;
}

export interface UseNavItemActiveState {
  active: Set<NavItemDefId>;
}

export interface NavigationBarPropsActiveColorOverrides {}
export interface NavigationBarPropsSubActiveColorOverrides {}
export interface UseNavItemActiveParameters {
  /**
   * Defines active items ids. (Controlled)
   */
  activeItems?: UseNavItemActiveState["active"];
  /**
   * Defines the active color for nav items.
   * @default "primary"
   */
  activeColor?: OverridableStringUnion<
    ComponentColorKey,
    NavigationBarPropsActiveColorOverrides
  >;
  /**
   * Defines the sub active color for nav items.
   * @default "standard"
   */
  subActiveColor?: OverridableStringUnion<
    ComponentColorKey,
    NavigationBarPropsSubActiveColorOverrides
  >;
  /**
   * If it's true, the active items auto expansion will be disabled, when changing pathname.
   * @default false
   */
  disableAutoExpandActiveItems?: boolean;
  /**
   * If it's true, the active items auto close expansion will be disabled on un active items, when changing pathname.
   * @default false
   */
  disableAutoUnExpandUnActiveItems?: boolean;
  /**
   * Callback fired when the active state of one or multiple item changes.
   * @param {Set<string>} activeItems Complete active items.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onActiveChange?: NavEventListener<"activeChange">;
  /**
   * Callback fired when an Item is active or unActive (when `setItemActive` fires).
   * @param {NavItemDef} item The modified item.
   * @param {boolean} isActive `true` if the item is active, `false` if it is unActive.
   * @param {React.SyntheticEvent | null} event The DOM event that triggered the change.
   */
  onItemActiveChange?: (
    item: NavItemDef,
    isActive: boolean,
    event: React.SyntheticEvent | null,
  ) => void;
}

export interface UseNavItemActiveEventLookup {
  activeChange: {
    params: UseNavItemActiveState["active"];
  };
}

export type UseNavItemActiveSignature = NavigationBarPluginSignature<{
  params: UseNavItemActiveParameters;
  state: UseNavItemActiveState;
  methods: UseNavItemActiveApiMethods;
  events: UseNavItemActiveEventLookup;
}>;

export default useNavItemActive;
