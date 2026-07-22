"use client";

import { UseDbApiReturnValue } from "./useDbApi";
import { useRouteLoader } from "../features/routeLoader";

export function useDbComponent(dbApi: UseDbApiReturnValue) {
  useRouteLoader(dbApi);
}
