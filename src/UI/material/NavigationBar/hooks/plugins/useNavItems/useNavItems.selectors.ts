import {
  NavItemDefId,
  NavItemDef,
} from "../../../NavItem/NavItem/NavItem.types";
import { NavStoreState } from "../../../store";
import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

export const navItemsRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["items"]
>((state) => state.treeView.items);

/**
 * Get the main items.
 * @param {boolean} useDefault If it's true, it will access default parent node items.
 * @returns The items state.
 */
export const navItemLookupSelector = createSelector(
  navItemsRootStateSelector,
  (items, useDefault?: boolean) =>
    (useDefault ? items.itemsDefaultLookup : items.itemsLookup) ?? [],
);

interface NavItemModelSelector {
  (
    navApiRef: NavSelectorApiRef,
  ): NavStoreState["treeView"]["items"]["itemModelLookup"];
  (navApiRef: NavSelectorApiRef, itemId?: NavItemDefId): NavItemDef;
}
/**
 * if itemId available.
 * - Get the model an item by `id`.
 *
 * Otherwise.
 * - Get all item models.
 * @param {NavItemDefId} itemId The id of item.
 * @returns The item model by given id, or item models.
 */
export const navItemModelSelector = createSelector(
  navItemsRootStateSelector,
  (items, itemId?: NavItemDefId) =>
    typeof itemId === "string"
      ? items.itemModelLookup?.[itemId]
      : items.itemModelLookup,
) as NavItemModelSelector;

/**
 * Get the ids of the item's children by root `id`.
 * @param {NavItemDefId} itemId The id of item, To get the root items, pass `null` as the `id`.
 * @returns The ids of the item's children.
 */
export const navItemOrderedChildrenIdsSelector = createSelector(
  navItemsRootStateSelector,
  (items, itemId: NavItemDefId | null) =>
    typeof itemId === "string"
      ? items.itemOrderedChildrenIdsLookup?.[itemId]
      : items.itemOrderedChildrenIdsLookup,
);

/**
 * Get the index numbers of the item's children by root `id`.
 * @param {NavItemDefId} itemId The id of item, To get the root items, pass `null` as the `id`.
 * @returns The index numbers of the item's children.
 */
export const navItemChildrenIndexesSelector = createSelector(
  navItemsRootStateSelector,
  (items, itemId: NavItemDefId | null) =>
    typeof itemId === "string"
      ? items.itemChildrenIndexesLookup?.[itemId]
      : items.itemChildrenIndexesLookup,
);
