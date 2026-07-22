import { DbStoreState } from "@/app/store/DbStore";
import { createSelector } from "@/UI/internals/StoreManager";

const selectorRouteLoaderState = (state: DbStoreState) => state.routeLoader;

export const selectorRouteLoaderIsLoading = createSelector(
  selectorRouteLoaderState,
  (routeLoaderState) => routeLoaderState.isLoading,
);
