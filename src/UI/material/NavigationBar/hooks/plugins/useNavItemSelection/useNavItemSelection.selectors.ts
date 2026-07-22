import { NavItemDefId } from "../../../NavItem";
import { NavStoreState } from "../../../store";
import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { navItemModelSelector } from "../useNavItems";
import {
  NavOutputSelector,
  NavSelectorApiRef,
} from "../../utils/useNavSelector";

/**
 * Get the selection model [[NavItemSelectionModel]].
 */
export const navSelectionModelSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["selection"]
>((state) => state.treeView.selection);

/**
 * Get the item ids.
 */
export const navSelectionIdsSelector = createSelector(
  navSelectionModelSelector,
  (selectionState) => selectionState.ids,
);

/**
 * if itemId available.
 * - Check if an item is selected.
 *
 * Otherwise.
 * - Get the selected items.
 * @param {NavItemDefId} itemId The id of item.
 * @returns `true` if the item is selected, `false` otherwise, or item selected object.
 */
export const navSelectedItemStateSelector = createSelector(
  navSelectionModelSelector,
  (selectionState, itemId?: NavItemDefId) =>
    typeof itemId === "string"
      ? selectionState.ids.has(itemId)
      : selectionState.ids,
);

/**
 * Get the mode of selection.
 * @returns {UseNavItemSelectionState["selection"]["mode"]} The selection mode.
 */
export const navSelectionModeSelector = createSelector(
  navSelectionModelSelector,
  (selectionState) => selectionState.mode,
);

/**
 * Check if selection is enabled.
 * @returns `true` if selection is enabled, `false` otherwise.
 */
export const navSelectionEnabledSelector = createSelector(
  navSelectionModelSelector,
  (selectionState) => selectionState.isEnabled,
);

/**
 * Get the exact isSelected item.
 *
 * @param {NavItemDefId} itemId The id of item.
 * @returns {boolean} `true` if isSelected, `false` otherwise.
 */
export const navSelectedItemSelector = createSelector(
  navItemModelSelector,
  navSelectionIdsSelector,
  navSelectionModeSelector,
  navSelectedItemStateSelector,
  navSelectionEnabledSelector,
  (item, selectedIds, selectionMode, isSelected, selectable) => {
    if (item?.children) {
      return false;
    }

    // if selection mode is "single" there must be one item selected
    if (selectionMode === "single" && selectedIds.size > 1) {
      const firstValue = new Set([selectedIds.keys().next().value]);
      return firstValue.has(item.id) && isSelected && selectable;
    }

    return isSelected && selectable;
  },
) as unknown as NavOutputSelector<NavSelectorApiRef, NavItemDefId, boolean>;
