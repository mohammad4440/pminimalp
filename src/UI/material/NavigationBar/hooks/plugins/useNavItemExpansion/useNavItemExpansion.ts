import * as React from "react";
import {
  NavItemDef,
  NavItemDefId,
} from "../../../NavItem/NavItem/NavItem.types";
import { navItemModelSelector } from "../useNavItems";
import { PopperProps } from "@mui/material/Popper";
import {
  navExpandedItemInSelector,
  navExpandedItemAnchorElSelector,
  navExpandedItemStateSelector,
  navExpansionModeSelector,
  navExpansionModelSelector,
} from "./useNavItemExpansion.selectors";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import {
  InstanceUpdater,
  NavigationBarPlugin,
  NavigationBarPluginSignature,
  useNavPluginSelector,
} from "../plugin";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import { useNavApiMethod } from "../../utils/useNavApiMethod";
import { NavEventListener } from "../../../Navigation/navigationBarEvents";

const defaultExpansionValue: NavItemExpansionValue = {
  in: false,
  anchorEl: null,
};
const defaultExpansionModel: NavItemExpansionModel = {
  ids: new Map(),
  mode: "collapse",
};

/**
 * The expansion plugin to support the nav item expansion.
 *
 * @param store - The NavigationTreeView store.
 * @returns Expansion publicAPIs and instance.
 */
const useNavItemExpansion: NavigationBarPlugin<
  UseNavItemExpansionSignature
> = ({ params, navApiRef }) => {
  const paramExpansionModel = React.useMemo(() => {
    return params.expansionModel;
  }, [params.expansionModel]);

  navApiRef.current.registerControlState({
    changeEvent: "expansionModelChange",
    stateId: "expansionModel",
    stateSelector: navExpansionModelSelector,
    propModel: paramExpansionModel,
    propOnChange: params.onExpansionModelChange,
  });

  const getExpandedItemState = ((itemId, hardSelector) => {
    return useNavPluginSelector(
      navApiRef,
      navExpandedItemStateSelector,
      itemId as string,
      hardSelector,
    );
  }) as UseNavItemExpansionApiMethods["getExpandedItemState"];

  const getItemExpanded: UseNavItemExpansionApiMethods["getItemExpanded"] =
    React.useCallback(
      (itemId, hardSelector) => {
        const isExpanded = useNavPluginSelector(
          navApiRef,
          navExpandedItemInSelector,
          itemId,
          hardSelector,
        );
        const anchorEl = useNavPluginSelector(
          navApiRef,
          navExpandedItemAnchorElSelector,
          itemId,
          hardSelector,
        );

        return { in: isExpanded, anchorEl };
      },
      [navApiRef],
    );

  const getItemExpandedIn: UseNavItemExpansionApiMethods["getItemExpandedIn"] =
    (itemId, hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navExpandedItemInSelector,
        itemId,
        hardSelector,
      );
    };

  const getItemExpandedAnchorEl: UseNavItemExpansionApiMethods["getItemExpandedAnchorEl"] =
    (itemId, hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navExpandedItemAnchorElSelector,
        itemId,
        hardSelector,
      );
    };

  const getItemExpansionMode: UseNavItemExpansionApiMethods["getItemExpansionMode"] =
    (hardSelector) => {
      return useNavPluginSelector(
        navApiRef,
        navExpansionModeSelector as any,
        undefined,
        hardSelector,
      );
    };

  /* instance ----------------------------------- */

  const setExpansionModel: UseNavItemExpansionApiMethods["setExpansionModel"] =
    React.useCallback(
      (expansionModel) => {
        const currentModel = navExpansionModelSelector(navApiRef);

        if (currentModel !== expansionModel) {
          navApiRef.current.setState((state) => {
            state.treeView.expansion = expansionModel;
          }, "expansionModelChange");
        }
      },
      [navApiRef],
    );

  const setItemExpansion: UseNavItemExpansionApiMethods["setItemExpansion"] =
    React.useCallback(
      (itemId, updater, event = null as unknown as React.SyntheticEvent) => {
        const item = navItemModelSelector(navApiRef, itemId);

        if (itemId && item.children?.length) {
          navApiRef.current.setState((state) => {
            const prevExpanded =
              state.treeView.expansion.ids.get(itemId) ?? defaultExpansionValue;
            const newState = resolveMaybeFn(updater, prevExpanded);

            const isExpanded =
              newState?.in !== undefined ? newState?.in : !prevExpanded?.in;
            const updateState = {
              in: isExpanded,
              anchorEl: newState?.anchorEl ?? prevExpanded?.anchorEl,
            };

            state.treeView.expansion.ids.set(itemId, updateState);
            params.onItemExpansionToggle?.(item, updateState, event);
          }, "expansionModelChange");
        }
      },
      [navApiRef, params.onItemExpansionToggle, params.onExpansionModelChange],
    );

  const setItemsExpansionRange: UseNavItemExpansionApiMethods["setItemsExpansionRange"] =
    React.useCallback(
      (expansionRange) => {
        if (!expansionRange) {
          const range = {} as Record<
            NavItemDefId,
            Partial<NavItemExpansionValue>
          >;
          const itemsModel = navItemModelSelector(navApiRef);

          Object.keys(itemsModel).forEach((itemId) => {
            range[itemId] = { in: true, anchorEl: null };
          });
          expansionRange = range;
        }

        Object.keys(expansionRange).forEach((itemId) => {
          const expandObj = (
            expansionRange as Record<
              NavItemDefId,
              Partial<NavItemExpansionValue>
            >
          )[itemId];

          setItemExpansion(
            itemId,
            (expandObj?.in || expandObj?.anchorEl
              ? expandObj
              : {
                  in: true,
                  anchorEl: null,
                }) as NavItemExpansionValue,
          );
        });
      },
      [setItemExpansion],
    );

  const setItemExpansionMode: UseNavItemExpansionApiMethods["setItemExpansionMode"] =
    React.useCallback(
      (mode) => {
        navApiRef.current.setState((state) => {
          const newMode = resolveMaybeFn(mode, state.treeView.expansion.mode);
          state.treeView.expansion.mode = newMode;
        }, "expansionModelChange");
      },
      [navApiRef],
    );

  useNavApiMethod(navApiRef, {
    getExpandedItemState,
    getItemExpanded,
    getItemExpandedIn,
    getItemExpandedAnchorEl,
    getItemExpansionMode,
    /** ------------- */
    setExpansionModel,
    setItemExpansion,
    setItemsExpansionRange,
    setItemExpansionMode,
  });

  useEnhancedEffect(() => {
    if (paramExpansionModel !== undefined) {
      navApiRef.current.setExpansionModel(paramExpansionModel);
    }
  }, [navApiRef, paramExpansionModel]);
};

useNavItemExpansion.getDefaultizedParams = {
  disableAutoChangeExpansionMode: false,
};
useNavItemExpansion.initializeState = (params, props) => {
  return {
    expansion:
      props.initialState?.expansion ??
      params.expansionModel ??
      defaultExpansionModel,
  };
};
useNavItemExpansion.params = {
  expansionModel: true,
  disableAutoChangeExpansionMode: true,
  onExpansionModelChange: true,
  onItemExpansionToggle: true,
};

export interface NavItemExpansionValue {
  in: boolean;
  anchorEl: PopperProps["anchorEl"];
}
export interface NavItemExpansionModel {
  ids: Map<NavItemDefId, NavItemExpansionValue>;
  mode: "collapse" | "popper";
}

export interface UseNavItemExpansionApiMethods {
  /**
   * Get the expanded item state with the given id.
   * To get the root expanded items, pass `null` as the `id`.
   * @param itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The expanded item state with given id, or items.
   */
  getExpandedItemState: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends NavItemDefId
    ? NavItemExpansionValue
    : NavItemExpansionModel["ids"];
  /**
   * Get the exact expanded item object `in` and `anchorEl`, with given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The expanded item object.
   */
  getItemExpanded: (
    itemId: NavItemDefId,
    hardSelector?: boolean,
  ) => NavItemExpansionValue;
  /**
   * Get the expanded item `isExpanded` without anchorEl, with given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns Boolean
   */
  getItemExpandedIn: (
    itemId: NavItemDefId,
    hardSelector?: boolean,
  ) => NavItemExpansionValue["in"];
  /**
   * Get the expanded item `anchorEl` without in, with given id.
   * @param {NavItemDefId} itemId The id of item.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns Popper anchorEl.
   */
  getItemExpandedAnchorEl: (
    itemId: NavItemDefId,
    hardSelector?: boolean,
  ) => NavItemExpansionValue["anchorEl"];
  /**
   * Get the mode of expansion.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   */
  getItemExpansionMode: (
    hardSelector?: boolean,
  ) => NavItemExpansionModel["mode"];
  /**
   * Sets the new expansion model.
   * @param {NavItemExpansionModel} selectionModel - The new expansion model.
   */
  setExpansionModel: (selectionModel: NavItemExpansionModel) => void;
  /**
   * Sets expand or unExpand of an item.
   *
   * @param {NavItemDefId} itemId - The id of item.
   * @param {InstanceUpdater<Partial<NavItemExpansionValue>>} updater - Optional override updater method to expand or unExpand.
   * @param {React.SyntheticEvent} event The DOM event that triggered the change.
   */
  setItemExpansion: (
    itemId: NavItemDefId,
    updater?: InstanceUpdater<Partial<NavItemExpansionValue>>,
    event?: React.SyntheticEvent,
  ) => void;
  /**
   * Sets expand or unExpand for multiple items.
   * To expand all items, pass `null` as the `expansionRange`.
   * @param {Record<NavItemDefId, Partial<NavItemExpansionValue>> | null} expansionRange - The expansionRange object.
   */
  setItemsExpansionRange: (
    expansionRange: Record<NavItemDefId, Partial<NavItemExpansionValue>> | null,
  ) => void;
  /**
   * Sets the mode of expansion.
   * @param mode - The mode of expansion, this can be a function.
   */
  setItemExpansionMode: (
    mode: InstanceUpdater<NavItemExpansionModel["mode"]>,
  ) => void;
}

export interface UseNavItemExpansionState {
  expansion: NavItemExpansionModel;
}

export interface UseNavItemExpansionParameters {
  /**
   * NavItem expansion model. (Controlled)
   */
  expansionModel?: NavItemExpansionModel;
  /**
   * If it's true the expansion mode will not be changed automatically.
   *
   * By default the NavigationBar component auto changes the expansion mode to "popper" when the `density` become "compact" or `orientation` become "horizontal".
   *
   * This action will be disabled if it's true.
   */
  disableAutoChangeExpansionMode?: boolean;
  /**
   * Callback fired when the expansion state of one or multiple item changes.
   * @param {NavItemExpansionModel} expansionModel With complete expansion model [[NavItemExpansionModel]].
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onExpansionModelChange?: NavEventListener<"expansionModelChange">;
  /**
   * Callback fired when an Item is expanded or collapsed.
   * @param {NavItemDef} itemId The modified item.
   * @param {boolean} isExpanded `true` if the item has just been expanded, `false` if it has just been collapsed.
   * @param {React.SyntheticEvent | null} event The DOM event that triggered the change.
   */
  onItemExpansionToggle?: (
    item: NavItemDef,
    expansionValue: NavItemExpansionValue,
    event: React.SyntheticEvent | null,
  ) => void;
}

export interface UseNavItemExpansionEventLookup {
  expansionModelChange: {
    params: NavItemExpansionModel;
  };
}

export type UseNavItemExpansionSignature = NavigationBarPluginSignature<{
  params: UseNavItemExpansionParameters;
  state: UseNavItemExpansionState;
  methods: UseNavItemExpansionApiMethods;
  events: UseNavItemExpansionEventLookup;
}>;

export default useNavItemExpansion;
