import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../../store";
import { NavItemDefId } from "../../../NavItem/NavItem/NavItem.types";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

export const navDisabledRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["disabled"]
>((state) => state.treeView.disabled);

/**
 * Get the disabled item state value.
 * @param {NavItemDefId} itemId The id of item.
 * @returns {boolean} `true` if the item is disabled, `false` otherwise.
 */
export const navDisabledItemStateSelector = createSelector(
  navDisabledRootStateSelector,
  (disabledState, itemId: NavItemDefId) => disabledState.has(itemId),
);
