import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../../store";
import { NavItemDefId } from "../../../NavItem/NavItem/NavItem.types";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

export const navLoadingRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["loading"]
>((state) => state.treeView.loading);

/**
 * Get the loading item state value by given itemId.
 * @param {NavItemDefId | null} itemId The id of item.
 * @returns {boolean} `true` if the item is loading, `false` otherwise.
 */
export const navLoadingItemStateSelector = createSelector(
  navLoadingRootStateSelector,
  (loadingState, itemId: NavItemDefId) => loadingState.has(itemId),
);
