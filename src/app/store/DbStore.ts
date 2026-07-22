"use strict";

import StoreManager, { StoreState } from "@/UI/internals/StoreManager";
import { initialRouteLoaderState, RouteLoaderState } from "./states/routeLoader";

export type DbStoreState = StoreState<{
  routeLoader: RouteLoaderState;
}>;

export const initialDbStoreState: Omit<DbStoreState, "cacheKey"> = {
  routeLoader: initialRouteLoaderState,
};

export default class DbStore extends StoreManager<DbStoreState> {}
