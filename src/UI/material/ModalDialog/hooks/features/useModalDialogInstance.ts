"use client";

import { DialogKey } from "./useModalDialog";
import { useModalDialogApi } from "../useModalDialogApi";
import { UseModalDialogHookExtractor } from "../../store";
import {
  ModalDialogInstance,
  ModalDialogReturnInstanceFn,
} from "../../store/ModalDialogInstance";

/**
 * Get the dialog `instance` with given dialogKey.
 * @template TUseModalDialogHook - The useModalDialog hook, to extract the properties.
 * @param {DialogKey} dialogKey The dialogKey of Dialog.
 * @returns Dialog `instance`.
 */
export function useModalDialogInstance<TUseModalDialogHook>(
  dialogKey: DialogKey,
): UseModalDialogInstanceReturnValue<TUseModalDialogHook> {
  const mdApiRef = useModalDialogApi();
  return mdApiRef.current.getDialogInstance<TUseModalDialogHook>(dialogKey);
}

export type UseModalDialogInstanceReturnValue<TUseModalDialogHook> =
  ModalDialogInstance<
    UseModalDialogHookExtractor<TUseModalDialogHook>["vars"],
    {
      [K in keyof UseModalDialogHookExtractor<TUseModalDialogHook>["instance"]]: ModalDialogReturnInstanceFn<
        UseModalDialogHookExtractor<TUseModalDialogHook>["vars"]
      >;
    }
  >;
