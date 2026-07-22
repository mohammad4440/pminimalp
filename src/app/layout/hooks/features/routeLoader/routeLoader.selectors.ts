import {
  createRootSelector,
  createSelector,
} from "@/UI/internals/StoreManager";
import { DbSelectorApi } from "../../db/useDbApi";
import { RouteLoaderState } from "@/app/store/states/routeLoader";

export const routeLoaderRootSelector = createRootSelector<
  DbSelectorApi,
  RouteLoaderState
>((state) => state.routeLoader);

export const routeLoaderIsLoadingSelector = createSelector(
  routeLoaderRootSelector,
  (loader) => loader.isLoading,
);
