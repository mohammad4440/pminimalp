"use strict";

import StoreManager from "@/UI/internals/StoreManager";
import {
  NavigationTreeViewProps,
  NavigationTreeViewTypeMap,
} from "../components/NavigationTreeView";
import {
  NavigationBarOwnerState,
  NavigationBarProps,
} from "../Navigation/NavigationBar.types";
import { MergePluginsProperty } from "../hooks/plugins";
import {
  NAVIGATION_Bar_PLUGINS,
  NavPluginsParams,
} from "../Navigation/NavigationBar.plugins";
import { DeepPartialSkipMapSet } from "@/UI/utils/deepmerge";
import { NavEvents } from "../Navigation";

export type NavPluginsState = MergePluginsProperty<
  typeof NAVIGATION_Bar_PLUGINS,
  "state"
>;

export type NavPluginsMethods = MergePluginsProperty<
  typeof NAVIGATION_Bar_PLUGINS,
  "methods"
>;

export type NavPluginsEvents = MergePluginsProperty<
  typeof NAVIGATION_Bar_PLUGINS,
  "events"
>;

type NavState = Pick<
  Required<NavigationBarProps>,
  "density" | "orientation" | "hideSubHeader"
> & {
  menuOpen: boolean;
};

/**
 * The state of NavigationBar store.
 */
export type NavStoreState = {
  navigationBar: {
    rootProps: NavigationBarProps & {
      ownerState: NavigationBarOwnerState;
    };
    navState: NavState;
  };
  treeView: {
    pathName: string;
    props: NavigationTreeViewProps<
      NavigationTreeViewTypeMap["defaultComponent"]
    >;
  } & NavPluginsState;
};

export type NavInitialStateCommunity = Partial<
  Pick<NavPluginsParams, "items"> & Omit<NavPluginsState, "items"> & NavState
>;

export default class NavigationBarStore extends StoreManager<
  NavStoreState,
  NavEvents
> {}
