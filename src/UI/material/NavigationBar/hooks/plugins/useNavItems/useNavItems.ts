import * as React from "react";
import {
  NavItemDef,
  NavItemDefId,
  NavItemDefStatus,
} from "../../../NavItem/NavItem/NavItem.types";
import {
  InstanceUpdater,
  NavigationBarPlugin,
  NavigationBarPluginSignature,
  useNavPluginSelector,
} from "../plugin";
import {
  navItemChildrenIndexesSelector,
  navItemModelSelector,
  navItemOrderedChildrenIdsSelector,
  navItemLookupSelector,
  navItemsRootStateSelector,
} from "./useNavItems.selectors";
import {
  buildSiblingIndexes,
  mergeHrefItemsWithParentId,
  processNavItemsLookups,
  NAVIGATION_TREE_VIEW_ROOT_PARENT_ID,
  defaultItemModel,
} from "./useNavItems.utils";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { prefixClassUPC } from "@/UI/utils/generateUtilityClass";
import useNavItemActive from "../useNavItemActive";
import useNavItemDisabled from "../useNavItemDisabled";
import useNavItemExpansion from "../useNavItemExpansion";
import useNavItemLoading from "../useNavItemLoading";
import useNavItemSelection from "../useNavItemSelection";
import { useNavApiMethod } from "../../utils/useNavApiMethod";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import { NavEventListener, NavigationBarProps } from "../../../Navigation";
import warnOnce from "@/UI/internals/warnOnce";

const itemsCache = new WeakMap();

export const createItemsState = (
  params: Pick<UseNavItemsParameters, "items" | "getItemId">,
  props?: NavigationBarProps,
): UseNavItemsState["items"] => {
  const items = params.items ?? props?.initialState?.items;

  if (itemsCache.has(items)) {
    return itemsCache.get(items);
  }
  if (!items) {
    throw new Error(
      [
        `${prefixClassUPC}: The NavigationBar component requires items prop.`,
      ].join("\n"),
    );
  } else if (!Array.isArray(items)) {
    throw new Error(
      [
        `${prefixClassUPC}: The NavigationBar component requires items prop as array.`,
        `The items prop was provided the inValid ${JSON.stringify(items)} value`,
      ].join("\n"),
    );
  }

  const mergedHrefItems = mergeHrefItemsWithParentId(items);
  const lookupItems = processNavItemsLookups({
    items: mergedHrefItems,
    getItemId: params?.getItemId,
  });

  const itemsState = {
    itemsDefaultLookup: items,
    itemsLookup: mergedHrefItems,
    ...lookupItems,
  };
  itemsCache.set(items, itemsState);
  return itemsState;
};

/**
 * The nav items plugin to support the nav items.
 *
 * @param store - The NavigationTreeView store.
 * @returns nav items publicAPIs and instance.
 */
const useNavItems: NavigationBarPlugin<UseNavItemsSignature> = ({
  params,
  navApiRef,
}) => {
  const paramItems = React.useMemo(() => {
    return params.items;
  }, [params.items]);

  navApiRef.current.registerControlState({
    changeEvent: "itemLookupChange",
    stateId: "items",
    stateSelector: (apiRef) => navItemLookupSelector(apiRef, true),
    propModel: paramItems,
    propOnChange: params.onItemsChange,
  });

  const getItem: UseNavItemsApiMethods["getItem"] = React.useCallback(
    (itemId, hardSelector) => {
      const item = useNavPluginSelector(
        navApiRef,
        navItemModelSelector,
        itemId,
        hardSelector,
      );

      return item ?? defaultItemModel;
    },
    [navApiRef],
  );

  const getItemStatus: UseNavItemsApiMethods["getItemStatus"] =
    React.useCallback(
      (itemId, hardSelector) => {
        const isActive = navApiRef.current.getItemActive(itemId, hardSelector);
        const isSelected = navApiRef.current.getItemSelected(
          itemId,
          hardSelector,
        );
        const isExpanded = navApiRef.current.getItemExpandedIn(
          itemId,
          hardSelector,
        );
        const isLink = navApiRef.current.getItemIsLink(itemId, hardSelector);
        const isExternal = navApiRef.current.getItemExternal(
          itemId,
          hardSelector,
        );
        const isDisabled = navApiRef.current.getItemDisabled(
          itemId,
          hardSelector,
        );
        const isLoading = navApiRef.current.getItemLoading(
          itemId,
          hardSelector,
        );

        return {
          isActive,
          isSelected: (isSelected && !isActive) as boolean,
          isExpanded,
          isLink,
          isExternal,
          isDisabled,
          isLoading,
        };
      },
      [navApiRef],
    );

  const getItemParentNode = ((useDefault = false, hardSelector) => {
    return useNavPluginSelector(
      navApiRef,
      navItemLookupSelector,
      useDefault,
      hardSelector,
    );
  }) as UseNavItemsApiMethods["getItemParentNode"];

  const getItemOrderedChildrenIds = ((itemId, hardSelector) => {
    return useNavPluginSelector(
      navApiRef,
      navItemOrderedChildrenIdsSelector,
      itemId,
      hardSelector,
    );
  }) as UseNavItemsApiMethods["getItemOrderedChildrenIds"];

  const getItemChildrenIndexes = ((itemId, hardSelector) => {
    return useNavPluginSelector(
      navApiRef,
      navItemChildrenIndexesSelector,
      itemId,
      hardSelector,
    );
  }) as UseNavItemsApiMethods["getItemChildrenIndexes"];

  /* instance ----------------------------------- */

  const setItems: UseNavItemsApiMethods["setItems"] = React.useCallback(
    (items) => {
      const currentItems = navItemsRootStateSelector(navApiRef, true);

      if (currentItems.itemsDefaultLookup !== items) {
        const itemsState = createItemsState({
          items,
          getItemId: params.getItemId,
        });

        navApiRef.current.setState((state) => {
          state.treeView.items = itemsState;
        }, "itemLookupChange");

        return itemsState;
      }

      return currentItems;
    },
    [navApiRef, params.getItemId],
  );

  const setItem: UseNavItemsApiMethods["setItem"] = React.useCallback(
    (itemId, updater) => {
      if (itemId && updater) {
        navApiRef.current.setState((state) => {
          const prevItemsState = state.treeView.items;

          const newModelMap = prevItemsState?.itemModelLookup as Record<
            string,
            NavItemDef
          >;
          const newItemOrderedChildrenIdsLookup =
            prevItemsState.itemOrderedChildrenIdsLookup;
          const newItemChildrenIndexesLookup =
            prevItemsState.itemChildrenIndexesLookup;

          if (newModelMap[itemId] == null) {
            warnOnce(
              `${prefixClassUPC}: NavigationBar in setItem ${itemId} was not found to set.`,
            );
          } else {
            const prevItem = prevItemsState?.itemModelLookup?.[itemId];
            const newItemObj = resolveMaybeFn(updater, prevItem);

            newModelMap[itemId] = {
              ...newItemObj,
              id: prevItem.id,
            };

            if (!Object.is(prevItem.children, newItemObj.children)) {
              newItemOrderedChildrenIdsLookup[itemId] = [];
              delete newItemChildrenIndexesLookup?.[itemId];

              newItemObj.children?.forEach((item) => {
                newModelMap[item.id] = item;
                newItemOrderedChildrenIdsLookup[itemId]?.push(item.id);
              });

              newItemChildrenIndexesLookup[itemId] = buildSiblingIndexes(
                newItemOrderedChildrenIdsLookup?.[itemId] as string[],
              );
            }

            const updated = {
              itemModelLookup: newModelMap,
              itemOrderedChildrenIdsLookup: newItemOrderedChildrenIdsLookup,
              itemChildrenIndexesLookup: newItemChildrenIndexesLookup,
            };

            state.treeView.items = {
              ...state.treeView.items,
              ...updated,
            };

            params.onItemModelChange?.(newModelMap[itemId], navApiRef);
            navApiRef.current.publishEvent(
              "itemModelChange",
              newModelMap[itemId],
            );
          }
        });
      }
    },
    [navApiRef, params.onItemModelChange],
  );

  const addItem: UseNavItemsApiMethods["addItem"] = React.useCallback(
    (itemModel, options = {}) => {
      const itemId = itemModel.id;
      const item = { ...defaultItemModel, ...itemModel };

      const {
        type = "included",
        includedItemId = NAVIGATION_TREE_VIEW_ROOT_PARENT_ID,
        position = "end",
      } = options;

      navApiRef.current.setState((state) => {
        const prevItemsState = state.treeView.items;

        if (item.id == null) {
          processNavItemsLookups.treeViewIdErrors.onIdNull(
            item,
            "reference from navApiRef `addItem`",
          );
        }

        if (prevItemsState.itemModelLookup[itemId] != null) {
          setItem(itemId, (prev) => ({
            ...prev,
            ...item,
          }));
          return;
        }

        const newModelMap = prevItemsState.itemModelLookup;

        const newItemOrderedChildrenIdsLookup =
          prevItemsState.itemOrderedChildrenIdsLookup;
        const newItemChildrenIndexesLookup =
          prevItemsState.itemChildrenIndexesLookup;

        newModelMap[itemId] = item;

        if (item?.children) {
          newItemOrderedChildrenIdsLookup[itemId] = [];
          delete newItemChildrenIndexesLookup?.[itemId];

          item.children.forEach((item) => {
            newModelMap[item.id] = item;
            newItemOrderedChildrenIdsLookup[itemId].push(item.id);
          });

          newItemChildrenIndexesLookup[itemId] = buildSiblingIndexes(
            newItemOrderedChildrenIdsLookup?.[itemId] as string[],
          );
        }

        if (type === "included") {
          const itemChildIndex = Object.keys(
            newItemChildrenIndexesLookup[includedItemId],
          ).length;

          if (position === "end") {
            newModelMap[includedItemId]?.children?.push(item);
            newItemOrderedChildrenIdsLookup[includedItemId].push(itemId);
            newItemChildrenIndexesLookup[includedItemId][itemId] =
              itemChildIndex;
          } else {
            newModelMap[includedItemId]?.children?.unshift(item);
            newItemOrderedChildrenIdsLookup[includedItemId].unshift(itemId);
            newItemChildrenIndexesLookup[includedItemId][itemId] =
              itemChildIndex;
          }
        }

        const updated = {
          itemModelLookup: newModelMap,
          itemOrderedChildrenIdsLookup: newItemOrderedChildrenIdsLookup,
          itemChildrenIndexesLookup: newItemChildrenIndexesLookup,
        };

        state.treeView.items = {
          ...state.treeView.items,
          ...updated,
        };
      });

      return () => {
        navApiRef.current.setState((state) => {
          const prevItemsState = state.treeView.items;
          const newModelMap = prevItemsState.itemModelLookup;

          const newItemOrderedChildrenIdsLookup =
            prevItemsState.itemOrderedChildrenIdsLookup;
          const newItemChildrenIndexesLookup =
            prevItemsState.itemChildrenIndexesLookup;

          delete newModelMap[itemId];
          delete newItemOrderedChildrenIdsLookup[itemId];
          delete newItemChildrenIndexesLookup[itemId];

          const updated = {
            itemModelLookup: newModelMap,
            itemOrderedChildrenIdsLookup: newItemOrderedChildrenIdsLookup,
            itemChildrenIndexesLookup: newItemChildrenIndexesLookup,
          };

          state.treeView.items = {
            ...state.treeView.items,
            ...updated,
          };
        });

        navApiRef.current.publishEvent("removeItem", {
          id: item.id,
        });
      };
    },
    [setItem],
  );

  useNavApiMethod(navApiRef, {
    getItem,
    getItemStatus,
    getItemParentNode,
    getItemOrderedChildrenIds,
    getItemChildrenIndexes,
    /** ------------- */
    setItems,
    setItem,
    addItem,
  });

  useEnhancedEffect(() => {
    if (Array.isArray(paramItems)) {
      const itemsState = navApiRef.current.setItems(paramItems);

      Object.keys(itemsState.itemModelLookup).forEach((itemId) => {
        const item = itemsState.itemModelLookup?.[itemId];

        if (item?.active !== undefined) {
          navApiRef.current.setItemActive(itemId, item.active);
        }
        if (item?.disabled !== undefined) {
          navApiRef.current.setItemDisabled(itemId, item.disabled);
        }
        if (item?.expanded !== undefined) {
          navApiRef.current.setItemExpansion(itemId, { in: item.expanded });
        }
        if (item?.loading !== undefined) {
          navApiRef.current.setItemLoading(itemId, item.loading);
        }
        if (item?.selected !== undefined) {
          navApiRef.current.setItemSelection(itemId, item.selected);
        }
      });
    }
  }, [navApiRef, paramItems]);
};

useNavItems.initializeState = (params, props) => ({
  items: createItemsState(params, props),
});
useNavItems.params = {
  items: true,
  getItemId: true,
  onItemsChange: true,
  onItemModelChange: true,
};

export interface UseNavItemsApiMethods {
  /**
   * Get the item with the given id.
   * It returns an object of `NavItemDef` properties.
   * @param {NavItemDefId} itemId The id of the item to retrieve.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns {NavItemDef} The item with the given id.
   */
  getItem: (itemId: NavItemDefId, hardSelector?: boolean) => NavItemDef;
  /**
   * Get the status of item with the given id.
   *
   * @param {NavItemDefId} itemId The id of the item to retrieve.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns {NavItemDefStatus} The complete status of current item.
   */
  getItemStatus: (
    itemId: NavItemDefId,
    hardSelector?: boolean,
  ) => NavItemDefStatus;
  /**
   * Get all the items lookup with merged href and parentIds.
   * @param {boolean} useDefault If it's true, it will access same format as provided by `props.items`.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns {NavItemDef[]} The items in the `NavigationBar`.
   */
  getItemParentNode: (
    useDefault?: boolean,
    hardSelector?: boolean,
  ) => NavItemDef[];
  /**
   * Get the ids of a given item's children.
   * Those ids are returned in the order they should be rendered.
   * To get the root items, pass `null` as the `id`.
   * @param {ItemId} itemId The id of the item to get the children of.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The ids of the item's children.
   */
  getItemOrderedChildrenIds: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends string ? NavItemDefId[] : Record<string, NavItemDefId[]>;
  /**
   * Get the index numbers of a given item's children.
   * Those index numbers are returned in the order they should be rendered.
   * To get the root items, pass `null` as the `id`.
   * @param {ItemId} itemId The id of the item to get the children of.
   * @param {boolean} hardSelector If it's false, the `useNavSelector` will be removed.
   * @returns The index numbers of the item's children.
   */
  getItemChildrenIndexes: <ItemId extends NavItemDefId | null = null>(
    itemId?: ItemId,
    hardSelector?: boolean,
  ) => ItemId extends string
    ? Record<NavItemDefId, number>
    : Record<string, Record<NavItemDefId, number>>;
  /**
   * Sets the new items lookup for NavigationBar.
   * @param {readonly NavItemDef[]} items The new items lookup.
   * @returns {UseNavItemsState["items"]} The resolved items state.
   */
  setItems: (items: readonly NavItemDef[]) => UseNavItemsState["items"];
  /**
   * Sets the item properties with given itemId.
   *
   * @param {NavItemDefId} itemId The id of item.
   * @param {InstanceUpdater<Omit<NavItemDef, "id">, NavItemDef>} updater The updater to set the item properties.
   */
  setItem: (
    itemId: NavItemDefId,
    updater: InstanceUpdater<Omit<NavItemDef, "id">, NavItemDef>,
  ) => void;
  /**
   * Add new item model to the navigation tree.
   * @param {NavItemDef} itemModel The new itemModel to add.
   * @param {UseNavItemsAddItemInstanceOptions} options - Optional options to manipulate the item layout.
   * @return Cleanup function.
   */
  addItem: (
    itemModel: NavItemDef,
    options?: UseNavItemsAddItemInstanceOptions,
  ) => () => void;
}

export interface UseNavItemsAddItemInstanceOptions {
  /**
   * Resolves the `addItem` type.
   *
   * If type is `included`, this item will be included with other items children.
   * @example
   * ```ts
   * navApiRef.addItem({ id: "user", element: "User Profile" }, { type: "included" })
   * // this item will be added directly with other items.
   * ```
   *
   * If type is `excluded`, this item will be excluded from other items only will present but will not render until use a custom `NavItem` component with itemId.
   * @example
   * ```ts
   * navApiRef.addItem({ id: "logout", element: "Logout" }, { type: "excluded" })
   * // this will render when using custom `NavItem` component with itemId.
   *
   * // Example in NavigationBar footerSection prop: now here will present in footerSection except other items.
   * ```
   *
   * footerSection={
   * ```tsx
   *  <NavItemTransitionGroupRootUL sx={{ width: "100%" }}>
   *     <NavItem itemId={"logout"} />
   *  </NavItemTransitionGroupRootUL>
   *  ```
   * }
   *
   * @default "included"
   */
  type?: "included" | "excluded";
  /**
   * Adds the item into the `includedItemId` children.
   *
   * Note: This only works when type is `included`.
   * @default NAVIGATION_TREE_VIEW_ROOT_PARENT_ID
   */
  includedItemId?: NavItemDefId;
  /**
   * Adds the item by position.
   * @default "end"
   */
  position?: "start" | "end";
}

export interface UseNavItemsState {
  items: {
    /**
     * The default items Lookup as exact format provided by `props.items`.
     */
    itemsDefaultLookup: readonly NavItemDef[];
    /**
     * The resolved items Lookup with merged href and parentIds.
     */
    itemsLookup: readonly NavItemDef[];
    /**
     * Model of each item as provided by `props.items` or by imperative items updates.
     */
    itemModelLookup: {
      [itemId: NavItemDefId]: NavItemDef;
    };
    /**
     * Ordered children ids of each item.
     */
    itemOrderedChildrenIdsLookup: {
      [itemId: NavItemDefId]: NavItemDefId[];
    };
    /**
     * Index of each child in the ordered children ids of its parent.
     */
    itemChildrenIndexesLookup: {
      [itemId: NavItemDefId]: { [itemId: NavItemDefId]: number };
    };
  };
}

export interface UseNavItemsParameters {
  /**
   * Defines the items of the `NavigationBar`. (Controlled)
   */
  items: readonly NavItemDef[];
  /**
   * Used to determine the id of a given item.
   *
   * @param {NavItemDef} item The item to check.
   * @returns {NavItemDefId} The id of the item.
   * @default (item) => item.id
   */
  getItemId?: (item: NavItemDef) => NavItemDefId;
  /**
   * Callback fired when items changes.
   * @param {readonly NavItemDef[]} items Complete items array.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onItemsChange?: NavEventListener<"itemLookupChange">;
  /**
   * Callback fired when an Item model properties changes.
   * @param {NavItemDef} itemModel Complete itemModel.
   * @param {UseNavigationBarApiReturnValue} navApiRef The apiRef.
   */
  onItemModelChange?: NavEventListener<"itemModelChange">;
}

export interface UseNavItemsEventLookup {
  itemLookupChange: {
    params: readonly NavItemDef[];
  };
  itemModelChange: {
    params: NavItemDef;
  };
  removeItem: {
    params: {
      id: NavItemDefId;
    };
  };
}

export type UseNavItemsSignature = NavigationBarPluginSignature<{
  params: UseNavItemsParameters;
  state: UseNavItemsState;
  methods: UseNavItemsApiMethods;
  events: UseNavItemsEventLookup;
  dependencies: [
    typeof useNavItemActive,
    typeof useNavItemDisabled,
    typeof useNavItemExpansion,
    typeof useNavItemLoading,
    typeof useNavItemSelection,
  ];
}>;

export default useNavItems;
