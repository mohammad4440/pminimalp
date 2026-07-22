import * as React from "react";
import {
  UseNavigationBarApiMethods,
  UseNavigationBarApiReturnValue,
} from "../useNavigationBarApi";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";

export function useNavApiMethod(
  navApiRef: UseNavigationBarApiReturnValue,
  apiMethods: Partial<UseNavigationBarApiMethods>,
) {
  const isFirstRender = React.useRef(true);

  useEnhancedEffect(() => {
    isFirstRender.current = false;
    navApiRef.current.register(apiMethods);
  }, [navApiRef, apiMethods]);

  if (isFirstRender.current) {
    navApiRef.current.register(apiMethods);
  }
}
