"use client";

import * as React from "react";
import {
  DialogKey,
  UseModalDialogApiReturnValue,
  UseModalDialogReturnValue,
} from "../hooks";
import { useMdSelector } from "../hooks/utils/useMdSelector";
import {
  selectorDialogByKey,
  selectorDialogsKeys,
  selectorDialogsState,
  selectorDialogStateDataByKey,
  selectorDialogStateDialogPropsByKey,
  selectorDialogStateInstanceByKey,
  selectorDialogStateVariablesByKey,
} from "../modalDialog.selectors";
import { ModalDialog, ModalDialogStoreState } from "./ModalDialogStore";
import { sterilizeModalDialogKey } from "../utils";
import { ModalDialogReturnInstanceFn } from "./ModalDialogInstance";

const instanceSterilizeKey = <TDialogKey extends DialogKey>(
  name: string,
  dialogKey: TDialogKey,
) => sterilizeModalDialogKey(name, dialogKey, "instance");

export function createModalDialogApiMethods(
  mdApiRef: UseModalDialogApiReturnValue,
): ModalDialogApiMethods {
  const getDialogState = React.useCallback(
    (dialogKey, hardSelector = true) => {
      const resolvedKey = instanceSterilizeKey(
        "getDialogState",
        dialogKey ?? [],
      );

      if (hardSelector) {
        return resolvedKey
          ? useMdSelector(mdApiRef, selectorDialogByKey, resolvedKey)
          : useMdSelector(mdApiRef, selectorDialogsState);
      }

      return resolvedKey
        ? selectorDialogByKey(mdApiRef, resolvedKey)
        : selectorDialogsState;
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogState"];

  const getDialogsKeys = React.useCallback(
    (hardSelector = true) => {
      if (hardSelector) {
        return useMdSelector(mdApiRef, selectorDialogsKeys);
      }
      return selectorDialogsKeys(mdApiRef);
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogsKeys"];

  /**
   * state
   */

  const getDialogData = React.useCallback(
    (dialogKey, hardSelector = true) => {
      const resolvedKey = instanceSterilizeKey("getDialogData", dialogKey);

      if (hardSelector) {
        return useMdSelector(
          mdApiRef,
          selectorDialogStateDataByKey,
          resolvedKey,
        );
      }
      return selectorDialogStateDataByKey(mdApiRef, resolvedKey);
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogData"];

  const getDialogVariables = React.useCallback(
    (dialogKey, hardSelector = true) => {
      const resolvedKey = instanceSterilizeKey("getDialogVariables", dialogKey);

      if (hardSelector) {
        return useMdSelector(
          mdApiRef,
          selectorDialogStateVariablesByKey,
          resolvedKey,
        );
      }
      return selectorDialogStateVariablesByKey(mdApiRef, resolvedKey);
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogVariables"];

  const getDialogProps = React.useCallback(
    (dialogKey, hardSelector = true) => {
      const resolvedKey = instanceSterilizeKey("getDialogProps", dialogKey);

      if (hardSelector) {
        return useMdSelector(
          mdApiRef,
          selectorDialogStateDialogPropsByKey,
          resolvedKey,
        );
      }
      return selectorDialogStateDialogPropsByKey(mdApiRef, resolvedKey);
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogProps"];

  const getDialogInstance = React.useCallback(
    (dialogKey, hardSelector = true) => {
      const resolvedKey = instanceSterilizeKey("getDialogInstance", dialogKey);

      if (hardSelector) {
        return useMdSelector(
          mdApiRef,
          selectorDialogStateInstanceByKey,
          resolvedKey,
        );
      }
      return selectorDialogStateInstanceByKey(mdApiRef, resolvedKey);
    },
    [mdApiRef],
  ) as ModalDialogApiMethods["getDialogInstance"];

  /** updaters ------------------------------ */

  return {
    getDialogState,
    getDialogsKeys,
    getDialogData,
    getDialogVariables,
    getDialogProps,
    getDialogInstance,
  };
}

export type ModalDialogStateResolver<TVars, TInstance> = ModalDialog<
  TVars,
  { [K in keyof TInstance]: ModalDialogReturnInstanceFn<TVars> }
>;

/**
 * @template TUseModalDialogHook The useModalDialog hook, to extract the properties.
 * @returns Extracted the properties of `useModalDialog` hook.
 */
export type UseModalDialogHookExtractor<TUseModalDialogHook> =
  TUseModalDialogHook extends (
    ...args: any
  ) => UseModalDialogReturnValue<any, infer TVars, infer TInstance>
    ? {
        vars: TVars;
        instance: TInstance;
      }
    : TUseModalDialogHook extends UseModalDialogReturnValue<
          any,
          infer TVars,
          infer TInstance
        >
      ? {
          vars: TVars;
          instance: TInstance;
        }
      : never;

export interface ModalDialogApiMethods {
  /**
   * Get the dialog with given dialogKey.
   * To get the root dialogs state, pass `null` as the `dialogKey`.
   * @param {DialogKey | null} dialogKey - The dialogKey of Dialog.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialog state or root dialogs state.
   */
  getDialogState: <TKey extends DialogKey | null>(
    dialogKey: TKey,
    hardSelector?: boolean,
  ) => TKey extends null ? ModalDialogStoreState["dialogs"] : ModalDialog;
  /**
   * Get the all dialogs keys as Array.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialogs keys as Array.
   */
  getDialogsKeys: (hardSelector?: boolean) => string[];
  /**
   * Get the dialog `data` with given dialogKey.
   * @template TUseModalDialogHook The useModalDialog hook, to extract the properties.
   * @param {DialogKey} dialogKey The dialogKey of Dialog.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialog `data`.
   */
  getDialogData: <TUseModalDialogHook>(
    dialogKey: DialogKey,
    hardSelector?: boolean,
  ) => ModalDialogStateResolver<
    UseModalDialogHookExtractor<TUseModalDialogHook>["vars"],
    UseModalDialogHookExtractor<TUseModalDialogHook>["instance"]
  >["data"];
  /**
   * Get the dialog `variables` with given dialogKey.
   * @template TUseModalDialogHook - The useModalDialog hook, to extract the properties.
   * @param {DialogKey} dialogKey The dialogKey of Dialog.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialog `variables`.
   */
  getDialogVariables: <TUseModalDialogHook>(
    dialogKey: DialogKey,
    hardSelector?: boolean,
  ) => ModalDialogStateResolver<
    UseModalDialogHookExtractor<TUseModalDialogHook>["vars"],
    UseModalDialogHookExtractor<TUseModalDialogHook>["instance"]
  >["variables"];
  /**
   * Get the dialog `dialogProps` with given dialogKey.
   * @template TUseModalDialogHook - The useModalDialog hook, to extract the properties.
   * @param {DialogKey} dialogKey The dialogKey of Dialog.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialog `dialogProps`.
   */
  getDialogProps: <TUseModalDialogHook>(
    dialogKey: DialogKey,
    hardSelector?: boolean,
  ) => ModalDialogStateResolver<
    UseModalDialogHookExtractor<TUseModalDialogHook>["vars"],
    UseModalDialogHookExtractor<TUseModalDialogHook>["instance"]
  >["dialogProps"];
  /**
   * Get the dialog `instance` with given dialogKey.
   * @template TUseModalDialogHook - The useModalDialog hook, to extract the properties.
   * @param {DialogKey} dialogKey The dialogKey of Dialog.
   * @param {boolean} hardSelector If it's false, the `useMdSelector` will be removed. Defaults to `true`.
   * @returns Dialog `instance`.
   */
  getDialogInstance: <TUseModalDialogHook>(
    dialogKey: DialogKey,
    hardSelector?: boolean,
  ) => ModalDialogStateResolver<
    UseModalDialogHookExtractor<TUseModalDialogHook>["vars"],
    UseModalDialogHookExtractor<TUseModalDialogHook>["instance"]
  >["instance"];
}
