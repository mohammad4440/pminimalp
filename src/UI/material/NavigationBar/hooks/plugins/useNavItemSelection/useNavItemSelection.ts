import * as React from "react";
import { navItemModelSelector } from "../useNavItems/useNavItems.selectors";
import {
  navSelectedItemSelector,
  navSelectedItemStateSelector,
  navSelectionEnabledSelector,
  navSelectionModeSelector,
  navSelectionModelSelector,
} from "./useNavItemSelection.selectors";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import {
  InstanceUpdater,
  NavigationBarPlugin,
  NavigationBarPluginSignature,
  useNavPluginSelector,
} from "../plugin";
import {
  NavItemDef,
  NavItemDefId,
} from "../../../NavItem/NavItem/NavItem.types";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import { useNavApiMethod } from "../../utils/useNavApiMethod";
import { UseNavigationBarApiReturnValue } from "../..";
import { NavEventListener } from "../../../Navigation/navigationBarEvents";

const defaultSelectionModel: NavItemSelectionModel = {
  ids: new Set(),
  mode: "single",
  isEnabled: true,
};

/**
 * The selection plugin to support the nav item selection.
 *
 * @param store - The NavigationTreeView store.
 * @returns Selection publicAPIs and instance.
 */
const useNavItemSelection: NavigationBarPlugin<
  UseNavItemSelectionSignature
> = ({ params, navApiRef }) => {
  const paramSelectionModel = React.useMemo(() => {
    return params.selectionModel;
  }, [params.selectionModel]);

  navApiRef.current.registerControlState({
    changeEvent: "selectionModelChange",
    stateId: "selectionModel",
    stateSelector: navSelectionModelSelector,
    propModel: paramSelectionModel,
    propOnChange: params.onSelectionModelChange,
  });

  const getSelectedItemState = React.useCallback(
    (itemId, hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navSelectedItemStateSelector,
        itemId,
        hardSelector,
      );
    },
    [navApiRef],
  ) as UseNavItemSelectionApiMethods["getSelectedItemState"];

  const getItemSelected: UseNavItemSelectionApiMethods["getItemSelected"] = (
    itemId,
    hardSelector,
  ) => {
    return useNavPluginSelector(
      navApiRef,
      navSelectedItemSelector,
      itemId,
      hardSelector,
    );
  };

  const getItemSelectable: UseNavItemSelectionApiMethods["getItemSelectable"] =
    (hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navSelectionEnabledSelector,
        undefined,
        hardSelector,
      );
    };

  const getItemSelectionMode: UseNavItemSelectionApiMethods["getItemSelectionMode"] =
    (hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navSelectionModeSelector,
        undefined,
        hardSelector,
      );
    };

  /* instance ----------------------------------- */

  const setSelectionModel: UseNavItemSelectionApiMethods["setSelectionModel"] =
    React.useCallback(
      (selectionModel) => {
        const currentModel = navSelectionModelSelector(navApiRef);

        if (currentModel !== selectionModel) {
          navApiRef.current.setState((state) => {
            state.treeView.selection = selectionModel;
          }, "selectionModelChange");
        }
      },
      [navApiRef],
    );

  const setItemSelection: UseNavItemSelectionApiMethods["setItemSelection"] =
    React.useCallback(
      (itemId, updater, event = null as unknown as React.SyntheticEvent) => {
        const item = navItemModelSelector(navApiRef, itemId);
        const selectable = navSelectionEnabledSelector(
          navApiRef as unknown as UseNavigationBarApiReturnValue,
        );

        if (itemId && !item?.children && selectable) {
          navApiRef.current.setState((state) => {
            const prevSelected = state.treeView.selection.ids;

            const newState = resolveMaybeFn(updater, prevSelected.has(itemId));
            const select =
              newState !== undefined ? newState : !prevSelected.has(itemId);

            if (state.treeView.selection.mode === "multiple") {
              if (prevSelected.has(itemId)) {
                state.treeView.selection.ids.delete(itemId);
                params.onItemSelectionToggle?.(item, false, event);
              } else {
                if (select) {
                  state.treeView.selection.ids.add(itemId);
                  params.onItemSelectionToggle?.(item, true, event);
                }
              }
            } else {
              if (select) {
                state.treeView.selection.ids = new Set([itemId]);
                params?.onItemSelectionToggle?.(item, true, event);
              } else {
                state.treeView.selection.ids = new Set();
                params?.onItemSelectionToggle?.(item, false, event);
              }
            }
          }, "selectionModelChange");
        }
      },
      [navApiRef, params.onItemSelectionToggle],
    );

  const setItemsSelectionRange: UseNavItemSelectionApiMethods["setItemsSelectionRange"] =
    React.useCallback(
      (selectionRange) => {
        if (!selectionRange) {
          const range = {} as Record<NavItemDefId, boolean>;
          const itemsModel = navItemModelSelector(navApiRef);

          Object.keys(itemsModel).forEach((itemId) => {
            range[itemId] = true;
          });
          selectionRange = range;
        }

        Object.keys(selectionRange).forEach((itemId) => {
          const forceState = selectionRange[itemId];
          setItemSelection(
            itemId,
            typeof forceState === "boolean" ? forceState : true,
          );
        });
      },
      [setItemSelection],
    );

  const setItemSelectionMode: UseNavItemSelectionApiMethods["setItemSelectionMode"] =
    React.useCallback(
      (mode) => {
        navApiRef.current.setState((state) => {
          const newMode = resolveMaybeFn(mode, state.treeView.selection.mode);
          state.treeView.selection.mode = newMode;
        }, "selectionModelChange");
      },
      [navApiRef],
    );

  const setItemSelectionEnabled: UseNavItemSelectionApiMethods["setItemSelectionEnabled"] =
    React.useCallback(
      (updater) => {
        navApiRef.current.setState((state) => {
          const isEnabled = resolveMaybeFn(
            updater,
            state.treeView.selection.isEnabled,
          );

          state.treeView.selection.isEnabled = isEnabled;
        }, "selectionModelChange");
      },
      [navApiRef],
    );

  useNavApiMethod(navApiRef, {
    getSelectedItemState,
    getItemSelected,
    getItemSelectable,
    getItemSelectionMode,
    /** -------------- */
    setSelectionModel,
    setItemSelection,
    setItemsSelectionRange,
    setItemSelectionMode,
    setItemSelectionEnabled,
  });

  useEnhancedEffect(() => {
    navApiRef.current.setItemSelectionEnabled(!params.disableSelection);

    if (paramSelectionModel !== undefined) {
      navApiRef.current.setSelectionModel(paramSelectionModel);
    }
  }, [navApiRef, paramSelectionModel, params.disableSelection]);
};

useNavItemSelection.getDefaultizedParams = {
  disableSelection: false,
};

useNavItemSelection.initializeState = (params, props) => {
  return {
    selection:
      props.initialState?.selection ??
      params.selectionModel ??
      defaultSelectionModel,
  };
};

useNavItemSelection.params = {
  selectionModel: true,
  disableSelection: true,
  onSelectionModelChange: true,
  onItemSelectionToggle: true,
};

export interface NavItemSelectionModel {
  ids: Set<NavItemDefId>;
  mode: "single" | "multiple";
  isEnabled: boolean;
}

export interface UseNavItemSelectionApiMethods {
  /**
   * Get the selected item state with the given id.
   * To get the root selected items, pass `null` as the `id`.
   * @param itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The selected item state with given id, or items.
   */
  getSelectedItemState: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends NavItemDefId ? boolean : NavItemSelectionModel["ids"];
  /**
   * Get the exact isSelected item with given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns `true` if isSelected, `false` otherwise.
   */
  getItemSelected: (itemId: NavItemDefId, hardSelector?: boolean) => boolean;
  /**
   * Get selection enabled.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns `true` if selection is enabled, `false` otherwise..
   */
  getItemSelectable: (hardSelector?: boolean) => boolean;
  /**
   * Get the mode of selection.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @return Selection mode.
   */
  getItemSelectionMode: (
    hardSelector?: boolean,
  ) => NavItemSelectionModel["mode"];
  /**
   * Sets the new selection model.
   * @param {NavItemSelectionModel} selectionModel - The new selection model.
   */
  setSelectionModel: (selectionModel: NavItemSelectionModel) => void;
  /**
   * Sets select or unSelect of an item.
   *
   * @param {NavItemDefId} itemId - The id of item.
   * @param {InstanceUpdater<boolean>} updater - Optional override updater method to select or unSelect.
   * @param {React.SyntheticEvent} event The DOM event that triggered the change.
   */
  setItemSelection: (
    itemId: NavItemDefId,
    updater?: InstanceUpdater<boolean>,
    event?: React.SyntheticEvent,
  ) => void;
  /**
   * Sets select or unSelect for multiple items.
   * To select all items, pass `null` as the `selectionRange`.
   * @param {Record<NavItemDefId, boolean> | null} selectionRange - The selectionRange object.
   */
  setItemsSelectionRange: (
    selectionRange: Record<NavItemDefId, boolean> | null,
  ) => void;
  /**
   * Sets the mode of selection.
   * @param {InstanceUpdater<NavItemSelectionModel["mode"]>} mode - The mode of selection, this can be a function.
   */
  setItemSelectionMode: (
    mode: InstanceUpdater<NavItemSelectionModel["mode"]>,
  ) => void;
  /**
   * To enable or disable the item selection.
   * @param {InstanceUpdater<boolean>} updater - To enable or disable
   */
  setItemSelectionEnabled: (updater: InstanceUpdater<boolean>) => void;
}

export interface UseNavItemSelectionState {
  selection: NavItemSelectionModel;
}

export interface UseNavItemSelectionParameters {
  /**
   * NavItem selection model. (Controlled)
   */
  selectionModel?: NavItemSelectionModel;
  /**
   * If `true` selection is disabled.
   * @default false
   */
  disableSelection?: boolean;
  /**
   * Callback fired when the selection state of one or multiple item changes.
   * @param {NavItemSelectionModel} selectionModel With complete selection model [[NavItemSelectionModel]].
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onSelectionModelChange?: NavEventListener<"selectionModelChange">;
  /**
   * Callback fired when an Item is selected or deselected.
   * @param {NavItemDefId} item The modified item.
   * @param {boolean} isSelected `true` if the item has just been selected, `false` if it has just been deselected.
   * @param {React.SyntheticEvent | null} event The DOM event that triggered the change.
   */
  onItemSelectionToggle?: (
    item: NavItemDef,
    isSelected: boolean,
    event: React.SyntheticEvent | null,
  ) => void;
}

export interface UseNavItemSelectionEventLookup {
  selectionModelChange: {
    params: NavItemSelectionModel;
  };
}

export type UseNavItemSelectionSignature = NavigationBarPluginSignature<{
  params: UseNavItemSelectionParameters;
  state: UseNavItemSelectionState;
  methods: UseNavItemSelectionApiMethods;
  events: UseNavItemSelectionEventLookup;
}>;

export default useNavItemSelection;
