import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../../store";
import { NavItemDefId } from "../../../NavItem/NavItem/NavItem.types";
import isActiveLink from "@/UI/utils/activeLink";
import { isExternalLink } from "@/UI/utils/url";
import { navItemModelSelector } from "../useNavItems";
import { navTreeViewCurrentPathNameSelector } from "../../core/useNavTreeViewProps";
import {
  NavOutputSelector,
  NavSelectorApiRef,
} from "../../utils/useNavSelector";

export const navActiveItemsRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]["active"]
>((state) => state.treeView.active);

/**
 * Get the active item state value with given itemId.
 * @param {NavItemDefId} itemId The id of item.
 * @returns {boolean} `true` if the item is active, `false` otherwise.
 */
export const navActiveItemStateSelector = createSelector(
  navActiveItemsRootStateSelector,
  (activeState, itemId: NavItemDefId) => activeState.has(itemId),
);

/**
 * Get the item that is link.
 * @returns {boolean} `true` if the item is link, `false` otherwise.
 */
export const navIsLinkItemSelector = createSelector(
  navItemModelSelector,
  (item) =>
    Boolean(item?.component === "a" || item?.href) && Boolean(!item?.children),
) as unknown as NavOutputSelector<NavStoreState, NavItemDefId, boolean>;

/**
 * Get the item that has external href.
 * @returns {boolean} `true` if the item `href` external, `false` otherwise.
 */
export const navExternalLinkedItemSelector = createSelector(
  navItemModelSelector,
  (item) => isExternalLink(item?.href as string),
) as unknown as NavOutputSelector<NavStoreState, NavItemDefId, boolean>;

/**
 * Get the exact isActive item by resolved pathName.
 * @returns {boolean} `true` if the item is isActive, `false` otherwise.
 */
export const navActiveItemSelector = createSelector(
  navActiveItemStateSelector,
  navItemModelSelector,
  navTreeViewCurrentPathNameSelector,
  (isActive, item, pathName) => {
    return (
      isActive ||
      (item?.href ? isActiveLink(pathName, item.href as string) : false)
    );
  },
) as unknown as NavOutputSelector<NavStoreState, NavItemDefId, boolean>;
