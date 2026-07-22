import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../../store";
import {
  UseNavTreeViewPropsParamTKey,
  UseNavTreeViewPropsReturnValue,
} from "./useNavTreeViewProps";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

export const navTreeViewRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["treeView"]
>((state) => state.treeView);

/**
 * Get the current pathName.
 * @param {NavStoreState} state The state of the navigation bar.
 * @returns {string} pathName as string.
 */
export const navTreeViewCurrentPathNameSelector = createSelector(
  navTreeViewRootStateSelector,
  (treeView) => treeView.pathName ?? "/",
);

/**
 * Get the states of NavigationBar.
 *
 * If key is string.
 *  - Returns a specific state.
 *
 * Otherwise
 * - Returns entire states.
 *
 * @param {UseNavTreeViewPropsParamTKey} key The key can be string | null.
 * @returns The Root props.
 */
export const navTreeViewPropsSelector = createSelector(
  navTreeViewRootStateSelector,
  (treeView, key: UseNavTreeViewPropsParamTKey) => {
    if (typeof key === "string") return treeView.props[key];
    return treeView.props;
  },
) as NavTreeViewPropsSelector;
interface NavTreeViewPropsSelector {
  <TKey extends UseNavTreeViewPropsParamTKey = null>(
    navApiRef: NavSelectorApiRef,
    key: TKey,
  ): UseNavTreeViewPropsReturnValue<TKey>;
  (navApiRef: NavSelectorApiRef): UseNavTreeViewPropsReturnValue;
}
