import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../../store";
import {
  UseNavRootPropsParamTKey,
  UseNavRootPropsReturnValue,
} from "./useNavRootProps";
import { NavSelectorApiRef } from "../../utils/useNavSelector";

export const navRootStateSelector = createRootSelector<
  NavSelectorApiRef,
  NavStoreState["navigationBar"]
>((state) => state.navigationBar);

/**
 * Get the root props of NavigationBar.
 *
 * If key is string.
 *  - Returns a specific prop.
 *
 * Otherwise
 * - Returns entire root props.
 *
 * @param {UseNavRootPropsParamTKey} key The key can be string | null.
 * @returns The root props.
 */
export const navRootPropsSelector = createSelector(
  navRootStateSelector,
  (navigationBar, key: UseNavRootPropsParamTKey) => {
    if (typeof key === "string") return navigationBar.rootProps[key];
    return navigationBar.rootProps;
  },
) as NavRootPropsSelector;

interface NavRootPropsSelector {
  <TKey extends UseNavRootPropsParamTKey = null>(
    navApiRef: NavSelectorApiRef,
    key: TKey,
  ): UseNavRootPropsReturnValue<TKey>;
  (navApiRef: NavSelectorApiRef): UseNavRootPropsReturnValue;
}
