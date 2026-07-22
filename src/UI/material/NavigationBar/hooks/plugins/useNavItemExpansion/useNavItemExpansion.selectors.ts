import { NavStoreState } from "../../../store";
import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavItemDefId } from "../../../NavItem/NavItem/NavItem.types";
import { navItemModelSelector } from "../useNavItems";
import { NavItemExpansionValue } from "./useNavItemExpansion";
import {
  NavOutputSelector,
  NavSelectorApiRef,
} from "../../utils/useNavSelector";

/**
 * Get the expansion model [[NavItemExpansionModel]].
 */
export const navExpansionModelSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["expansion"]
>((state) => state.treeView.expansion);

/**
 * if itemId available.
 * - Check if an item is expanded.
 *
 * Otherwise.
 * - Get the expanded items.
 * @param {NavItemDefId} itemId The id of item.
 * @returns expanded object if the item is expanded, `false` otherwise.
 */
export const navExpandedItemStateSelector = createSelector(
  navExpansionModelSelector,
  (expansionState, itemId?: NavItemDefId) =>
    typeof itemId === "string"
      ? expansionState.ids.get(itemId)
      : expansionState.ids,
);

/**
 * Get the mode of expansion.
 * @returns {UseNavItemExpansionState["expansion"]["mode"]} the mode of expansion.
 */
export const navExpansionModeSelector = createSelector(
  navExpansionModelSelector,
  (expansionState) => expansionState.mode,
);

/**
 * Get the isExpanded item.
 *
 * @param {NavItemDefId} itemId The id of item.
 * @returns {boolean} `true` is isExpanded, `false` otherwise.
 */
export const navExpandedItemInSelector = createSelector(
  navExpandedItemStateSelector,
  navItemModelSelector,
  (expanded, item) => {
    if (item?.children?.length === 0) {
      return false;
    }

    return Boolean((expanded as NavItemExpansionValue)?.in);
  },
) as unknown as NavOutputSelector<
  NavSelectorApiRef,
  NavItemDefId,
  NavItemExpansionValue["in"]
>;

/**
 * Get the expanded anchorEl item.
 *
 * @param {NavItemDefId} itemId The id of item.
 * @returns {NavItemExpansionValue["anchorEl"]} The expanded anchorEl.
 */
export const navExpandedItemAnchorElSelector = createSelector(
  navExpandedItemStateSelector,
  (expanded) => (expanded as NavItemExpansionValue)?.anchorEl,
) as unknown as NavOutputSelector<
  NavSelectorApiRef,
  NavItemDefId,
  NavItemExpansionValue["anchorEl"]
>;
