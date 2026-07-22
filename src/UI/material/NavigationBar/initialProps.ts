import { NavStoreState } from "./store";

export const initialNavigationBarNavState: NavStoreState["navigationBar"]["navState"] =
  {
    menuOpen: false,
    density: "comfortable",
    orientation: "vertical",
    hideSubHeader: false,
  };
export const navigationBarNavStateKey = Object.keys(
  initialNavigationBarNavState,
) as ReadonlyArray<keyof NavStoreState["navigationBar"]["navState"]>;
