"use strict";

import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { ModalDialog, ModalDialogDataOptions } from "../../store";
import { UseModalDialogApiReturnValue } from "../useModalDialogApi";

export function useModalDialogStateResolver(
  mdApiRef: UseModalDialogApiReturnValue,
  dialogState: ModalDialog,
): ModalDialogDataOptions<any, {}, false> {
  const {
    data = {},
    dialogProps = {},
    variables = null,
    instance = {},
  } = dialogState;

  const selectorArgs = [dialogProps, variables, instance, mdApiRef];

  return {
    title: resolveMaybeFn((data as any)?.title, ...selectorArgs),
    content: resolveMaybeFn((data as any)?.content, ...selectorArgs),
    actions: resolveMaybeFn((data as any)?.actions, ...selectorArgs),
    props: resolveMaybeFn((data as any)?.props, ...selectorArgs),
  };
}
