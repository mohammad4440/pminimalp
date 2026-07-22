import * as React from "react";
import {
  NavItemDefId,
  NavItemDef,
} from "../../../NavItem/NavItem/NavItem.types";
import { navItemModelSelector } from "../useNavItems";
import {
  navDisabledItemStateSelector,
  navDisabledRootStateSelector,
} from "./useNavItemDisabled.selectors";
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
 * The disabled item plugin to support the nav item disabled item.
 *
 * @param store - The NavigationTreeView store.
 * @returns Disabled item publicAPIs and instance.
 */
const useNavItemDisabled: NavigationBarPlugin<UseNavItemDisabledSignature> = ({
  params,
  navApiRef,
}) => {
  navApiRef.current.registerControlState({
    changeEvent: "disabledChange",
    stateId: "disabled",
    stateSelector: navDisabledRootStateSelector,
    propModel: params.disabledItems,
    propOnChange: params.onDisabledChange,
  });

  const getItemDisabled = ((itemId, hardSelector) => {
    const selector =
      typeof itemId === "string"
        ? navDisabledItemStateSelector
        : navDisabledRootStateSelector;

    return useNavPluginSelector(navApiRef, selector, itemId, hardSelector);
  }) as UseNavItemDisabledApiMethods["getItemDisabled"];

  /* instance ----------------------------------- */
  const setDisabledState: UseNavItemDisabledApiMethods["setDisabledState"] =
    React.useCallback(
      (disabledState) => {
        const currentState = navDisabledRootStateSelector(navApiRef);

        if (currentState !== disabledState) {
          navApiRef.current.setState((state) => {
            state.treeView.disabled = disabledState;
          }, "disabledChange");
        }
      },
      [navApiRef],
    );

  const setItemDisabled: UseNavItemDisabledApiMethods["setItemDisabled"] =
    React.useCallback(
      (itemId, updater, event = null as unknown as React.SyntheticEvent) => {
        const item = navItemModelSelector(navApiRef, itemId);

        if (itemId) {
          navApiRef.current.setState((state) => {
            const prevState = state.treeView.disabled;
            const newState = resolveMaybeFn(updater, prevState.has(itemId));
            const isDisabled =
              newState !== undefined ? newState : !prevState.has(itemId);

            if (isDisabled) {
              state.treeView.disabled.add(itemId);
            } else {
              state.treeView.disabled.delete(itemId);
            }

            params.onItemDisabledChange?.(item, isDisabled, event);
          }, "disabledChange");
        }
      },
      [navApiRef, params.onItemDisabledChange],
    );

  const setItemsDisabledRange: UseNavItemDisabledApiMethods["setItemsDisabledRange"] =
    React.useCallback(
      (disabledRange) => {
        if (!disabledRange) {
          const range = {} as Record<NavItemDefId, boolean>;
          const itemsModel = navItemModelSelector(navApiRef);

          Object.keys(itemsModel).forEach((itemId) => {
            range[itemId] = true;
          });
          disabledRange = range;
        }

        Object.keys(disabledRange).forEach((itemId) => {
          const forceState = disabledRange[itemId];
          setItemDisabled(
            itemId,
            typeof forceState === "boolean" ? forceState : true,
          );
        });
      },
      [setItemDisabled],
    );

  useNavApiMethod(navApiRef, {
    getItemDisabled,
    setDisabledState,
    setItemDisabled,
    setItemsDisabledRange,
  });

  useEnhancedEffect(() => {
    if (params.disabledItems !== undefined) {
      navApiRef.current.setDisabledState(params.disabledItems);
    }
  }, [navApiRef, params.disabledItems]);
};

useNavItemDisabled.initializeState = (params, props) => ({
  disabled: props.initialState?.disabled ?? params.disabledItems ?? new Set(),
});
useNavItemDisabled.params = {
  disabledItems: true,
  onDisabledChange: true,
  onItemDisabledChange: true,
};

type DisabledState = UseNavItemDisabledState["disabled"];

export interface UseNavItemDisabledApiMethods {
  /**
   * Get the disabled item with the given id.
   * To get the root disabled items, pass `null` as the `id`.
   * @param itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The disabled item with given id, or items.
   */
  getItemDisabled: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends string ? boolean : DisabledState;
  /**
   * Sets the new disabledState.
   * @param {UseNavItemDisabledState["disabled"]} disabledState - The new disabledState.
   */
  setDisabledState: (
    disabledState: UseNavItemDisabledState["disabled"],
  ) => void;
  /**
   * Sets to toggle disable of an item.
   *
   * @param {NavItemDefId} itemId - The id of item.
   * @param {InstanceUpdater<boolean>} updater - Optional override updater method to toggle disable.
   * @param {React.SyntheticEvent} event The DOM event that triggered the change.
   */
  setItemDisabled: (
    itemId: NavItemDefId,
    updater?: InstanceUpdater<boolean>,
    event?: React.SyntheticEvent,
  ) => void;
  /**
   * Sets to toggle disable for multiple items.
   * To disable all items, pass `null` as the `disabledRange`.
   * @param {Record<NavItemDefId, boolean> | null} disabledRange - The disabledRange object.
   */
  setItemsDisabledRange: (
    disabledRange: Record<NavItemDefId, boolean> | null,
  ) => void;
}

export interface UseNavItemDisabledState {
  disabled: Set<NavItemDefId>;
}

export interface UseNavItemDisabledParameters {
  /**
   * Defines disabled items ids. (Controlled)
   */
  disabledItems?: UseNavItemDisabledState["disabled"];
  /**
   * Callback fired when the disable state of one or multiple item changes.
   * @param {Set<string>} disabledItems Complete disable items.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onDisabledChange?: NavEventListener<"disabledChange">;
  /**
   * Callback fired when an Item is disabled (when `setItemDisabled` fires).
   * @param {NavItemDef} item The modified item.
   * @param {boolean} isDisabled `true` if the item has just been disabled, `false` otherwise.
   * @param {React.SyntheticEvent | null} event The DOM event that triggered the change.
   */
  onItemDisabledChange?: (
    item: NavItemDef,
    isDisabled: boolean,
    event: React.SyntheticEvent | null,
  ) => void;
}

export interface UseNavItemDisabledEventLookup {
  disabledChange: {
    params: UseNavItemDisabledState["disabled"];
  };
}

export type UseNavItemDisabledSignature = NavigationBarPluginSignature<{
  params: UseNavItemDisabledParameters;
  state: UseNavItemDisabledState;
  methods: UseNavItemDisabledApiMethods;
  events: UseNavItemDisabledEventLookup;
}>;

export default useNavItemDisabled;
