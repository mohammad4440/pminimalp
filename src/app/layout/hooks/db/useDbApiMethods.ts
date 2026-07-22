import React from "react";
import { UseDbApiMethods } from "./apiMethods";
import { UseDbApiReturnValue } from "./useDbApi";
import useEnhancedEffect from "@mui/utils/useEnhancedEffect";

export function useDbApiMethod(
  dbApi: UseDbApiReturnValue,
  apiMethods: Partial<UseDbApiMethods>,
) {
  const isFirstRender = React.useRef(true);

  useEnhancedEffect(() => {
    dbApi.current.register(apiMethods);
  }, [dbApi, apiMethods]);

  if (isFirstRender.current) {
    dbApi.current.register(apiMethods);
  }
}
