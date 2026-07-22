import * as React from "react";
import { UseDbApiReturnValue } from "../../db/useDbApi";
import { useDbApiMethod } from "../../db/useDbApiMethods";

export function useRouteLoader(dbApi: UseDbApiReturnValue) {
  const startRouteLoading: UseRouteLoaderApiMethods["startRouteLoading"] =
    React.useCallback(() => {
      dbApi.current.setState((state) => {
        state.routeLoader.isLoading = true;
      });
    }, [dbApi]);

  const stopRouteLoading: UseRouteLoaderApiMethods["stopRouteLoading"] =
    React.useCallback(() => {
      dbApi.current.setState((state) => {
        state.routeLoader.isLoading = false;
      });
    }, [dbApi]);

  useDbApiMethod(dbApi, { startRouteLoading, stopRouteLoading });
}

export interface UseRouteLoaderApiMethods {
  startRouteLoading: () => void;
  stopRouteLoading: () => void;
}
