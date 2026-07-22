import * as React from "react";
import {
  NavItemDefId,
  NavItemDef,
} from "../../../NavItem/NavItem/NavItem.types";
import { navItemModelSelector } from "../useNavItems";
import {
  navLoadingItemStateSelector,
  navLoadingRootStateSelector,
} from "./useNavItemLoading.selectors";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import {
  InstanceUpdater,
  NavigationBarPlugin,
  NavigationBarPluginSignature,
  useNavPluginSelector,
} from "../plugin";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import { useNavApiMethod } from "../../utils/useNavApiMethod";
import { NavEventListener } from "../../../Navigation";

/**
 * The loading item plugin to support the nav item loading item.
 *
 * @param store - The NavigationTreeView store.
 * @returns Loading item publicAPIs and instance.
 */
const useNavItemLoading: NavigationBarPlugin<UseNavItemLoadingSignature> = ({
  params,
  navApiRef,
}) => {
  navApiRef.current.registerControlState({
    changeEvent: "loadingChange",
    stateId: "loading",
    stateSelector: navLoadingRootStateSelector,
    propModel: params.loadingItems,
    propOnChange: params.onLoadingChange,
  });

  const getItemLoading = ((itemId, hardSelector) => {
    const selector =
      typeof itemId === "string"
        ? navLoadingItemStateSelector
        : navLoadingRootStateSelector;

    return useNavPluginSelector(navApiRef, selector, itemId, hardSelector);
  }) as UseNavItemLoadingApiMethods["getItemLoading"];

  /* instance ----------------------------------- */

  const setLoadingState: UseNavItemLoadingApiMethods["setLoadingState"] =
    React.useCallback(
      (loadingState) => {
        const currentState = navLoadingRootStateSelector(navApiRef);

        if (currentState !== loadingState) {
          navApiRef.current.setState((state) => {
            state.treeView.loading = loadingState;
          }, "loadingChange");
        }
      },
      [navApiRef],
    );

  const setItemLoading: UseNavItemLoadingApiMethods["setItemLoading"] =
    React.useCallback(
      (itemId, updater, event = null as unknown as React.SyntheticEvent) => {
        const item = navItemModelSelector(navApiRef, itemId);

        if (item)
          navApiRef.current.setState((state) => {
            const prevState = state.treeView.loading;
            const newState = resolveMaybeFn(updater, prevState.has(itemId));
            const isLoading =
              newState !== undefined ? newState : !prevState.has(itemId);

            if (isLoading) {
              state.treeView.loading.add(itemId);
            } else {
              state.treeView.loading.delete(itemId);
            }

            params.onItemLoadingChange?.(item, isLoading, event);
          }, "disabledChange");
      },
      [navApiRef, params.onItemLoadingChange],
    );

  const setItemsLoadingRange: UseNavItemLoadingApiMethods["setItemsLoadingRange"] =
    React.useCallback(
      (loadingRange) => {
        if (!loadingRange) {
          const range = {} as Record<NavItemDefId, boolean>;
          const itemsModel = navItemModelSelector(navApiRef);

          Object.keys(itemsModel).forEach((itemId) => {
            range[itemId] = true;
          });
          loadingRange = range;
        }

        Object.keys(loadingRange).map((itemId) => {
          const forceState = loadingRange[itemId];
          setItemLoading(
            itemId,
            typeof forceState === "boolean" ? forceState : true,
          );
        });
      },
      [setItemLoading],
    );

  useNavApiMethod(navApiRef, {
    getItemLoading,
    setLoadingState,
    setItemLoading,
    setItemsLoadingRange,
  });

  useEnhancedEffect(() => {
    if (params.loadingItems) {
      navApiRef.current.setLoadingState(params.loadingItems);
    }
  }, [navApiRef, params.loadingItems]);
};

useNavItemLoading.initializeState = (params, props) => ({
  loading: props.initialState?.loading ?? params.loadingItems ?? new Set(),
});
useNavItemLoading.params = {
  loadingItems: true,
  onLoadingChange: true,
  onItemLoadingChange: true,
};

type LoadingState = UseNavItemLoadingState["loading"];

export interface UseNavItemLoadingApiMethods {
  /**
   * Get the loading item with the given id.
   * To get the root loading items, pass `null` as the `id`.
   * @param itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The loading item with given id, or items.
   */
  getItemLoading: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends string ? boolean : LoadingState;
  /**
   * Sets the new loadingState.
   * @param {UseNavItemLoadingState["loading"]} loadingState - The new loadingState.
   */
  setLoadingState: (loadingState: UseNavItemLoadingState["loading"]) => void;
  /**
   * Sets to toggle loading of an item.
   *
   * @param {NavItemDefId} itemId - The id of item.
   * @param {InstanceUpdater<boolean>} updater - Optional override updater method to toggle loading.
   * @param {React.SyntheticEvent} event The DOM event that triggered the change.
   */
  setItemLoading: (
    itemId: NavItemDefId,
    updater?: InstanceUpdater<boolean>,
    event?: React.SyntheticEvent,
  ) => void;
  /**
   * Sets to toggle loading for multiple items.
   * To loading all items, pass `null` as the `loadingRange`.
   * @param {Record<NavItemDefId, boolean> | null} loadingRange - The loadingRange object.
   */
  setItemsLoadingRange: (
    loadingRange: Record<NavItemDefId, boolean> | null,
  ) => void;
}

export interface UseNavItemLoadingState {
  loading: Set<NavItemDefId>;
}

export interface UseNavItemLoadingParameters {
  /**
   * Defines loading items ids. (Controlled)
   */
  loadingItems?: UseNavItemLoadingState["loading"];
  /**
   * Callback fired when the loading state of one or multiple item changes.
   * @param {Set<string>} loadingItems Complete loading items.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onLoadingChange?: NavEventListener<"loadingChange">;
  /**
   * Callback fired when an Item is loading (when `setItemLoading` fires).
   * @param {NavItemDefId} item The modified item.
   * @param {boolean} isLoading `true` if the item has just loading, `false` otherwise.
   * @param {React.SyntheticEvent | null} event The DOM event that triggered the change.
   */
  onItemLoadingChange?: (
    item: NavItemDef,
    isLoading: boolean,
    event: React.SyntheticEvent | null,
  ) => void;
}

export interface UseNavItemLoadingEventLookup {
  loadingChange: {
    params: UseNavItemLoadingState["loading"];
  };
}

export type UseNavItemLoadingSignature = NavigationBarPluginSignature<{
  params: UseNavItemLoadingParameters;
  state: UseNavItemLoadingState;
  methods: UseNavItemLoadingApiMethods;
  events: UseNavItemLoadingEventLookup;
}>;

export default useNavItemLoading;
