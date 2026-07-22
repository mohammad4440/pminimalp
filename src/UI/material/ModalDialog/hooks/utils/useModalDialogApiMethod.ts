import * as React from "react";
import useEnhancedEffect from "@/UI/hooks/useEnhancedEffect";
import { UseModalDialogApiReturnValue } from "..";
import { ModalDialogApiMethods } from "../../store";

export function useModalDialogApiMethod(
  mdApiRef: UseModalDialogApiReturnValue,
  apiMethods: Partial<ModalDialogApiMethods>
) {
  const isFirstRender = React.useRef(true);

  useEnhancedEffect(() => {
    isFirstRender.current = false;
    mdApiRef.current.register(apiMethods);
  }, [mdApiRef, apiMethods]);

  if (isFirstRender.current) {
    mdApiRef.current.register(apiMethods);
  }
}
