import { createSelector } from "@/UI/internals/StoreManager";
import { navRootStateSelector } from "../useNavRootProps/useNavRootProps.selectors";
import { UseNavStateParamTKey, UseNavStateReturnValue } from "./useNavState";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

/**
 * Get the states of NavigationBar.
 *
 * If key is string.
 *  - Returns a specific state.
 *
 * Otherwise
 * - Returns entire states.
 *
 * @param {TKey} key The key can be string | null.
 * @returns The NavigationBar states.
 */
export const navStateSelector = createSelector(
  navRootStateSelector,
  (navigationBar, key: UseNavStateParamTKey) => {
    if (typeof key === "string") return navigationBar.navState[key];
    return navigationBar.navState;
  },
) as NavStateSelector;

interface NavStateSelector {
  <TKey extends UseNavStateParamTKey = null>(
    navApiRef: NavSelectorApiRef,
    key: TKey,
  ): UseNavStateReturnValue<TKey>;
  (navApiRef: NavSelectorApiRef): UseNavStateReturnValue;
}
