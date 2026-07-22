"use client";

import * as React from "react";
import { useModalDialogApi } from "../useModalDialogApi";
import { ModalDialogDataOptions, ModalDialog } from "../../store";
import { shouldForwardField } from "@/UI/utils/mergeProps";
import { sterilizeModalDialogKey } from "../../utils/sterilizeModalDialogKey";
import {
  createModalDialogInstance,
  resolveModalDialogCustomInstance,
} from "../../utils/createModalDialogInstance";
import {
  ModalDialogInstance,
  ModalDialogInstanceFnParams,
  ModalDialogReturnInstanceFn,
} from "../../store/ModalDialogInstance";

/**
 * The main hook of ModalDialog to create the Dialog.
 *
 * @param options - The options to create the dialog.
 * @param stateValues - The stateValues to define default variables and custom instance for dialog.
 * @returns An object containing: `run`, `options`, `stateValues` and `instance`.
 */
export function useModalDialog<
  TDialogKey extends DialogKey,
  TVariables,
  TInstance extends UseModalDialogRunCustomInstance<TVariables>,
>(
  options: UseModalDialogOptions<TDialogKey, TVariables>,
  stateValues?: UseModalDialogStateValues<TVariables, TInstance>,
): UseModalDialogReturnValue<TDialogKey, TVariables, TInstance> {
  type ReturnValue = UseModalDialogReturnValue<
    TDialogKey,
    TVariables,
    TInstance
  >;
  const mdApiRef = useModalDialogApi();
  const dialogKey = sterilizeModalDialogKey(
    "useModalDialog",
    options.dialogKey,
  );

  if (
    Boolean(
      stateValues?.dialogCache && mdApiRef.current.dialogsCache.has(dialogKey),
    )
  ) {
    return mdApiRef.current.dialogsCache.get(dialogKey) as ReturnValue;
  }

  /** instance */
  const dialogInstance = createModalDialogInstance<TVariables>({
    mdApiRef,
    dialogKey,
  });
  /** custom instance */
  const resolvedCustomInstance = resolveModalDialogCustomInstance({
    mdApiRef,
    dialogKey,
    initialInstance: dialogInstance,
    customInstance: stateValues?.instance as TInstance,
  });

  const mergedInstance = { ...dialogInstance, ...resolvedCustomInstance };

  const runDialog: ReturnValue["run"] = (overrideData, initialVariables) => {
    const mergedData = {
      ...shouldForwardField(options, (o) => o !== "dialogKey"),
      ...overrideData,
    };

    React.useEffect(() => {
      mdApiRef.current.setState((state) => {
        const prevState = state.dialogs?.get(dialogKey);
        const variables =
          initialVariables ??
          stateValues?.initialVariables ??
          prevState?.variables ??
          null;

        state.dialogs.set(dialogKey, {
          data: mergedData,
          variables,
          instance: mergedInstance,
          dialogProps: prevState?.dialogProps ?? { open: false },
          isCached: Boolean(stateValues?.dialogCache),
        } as unknown as ModalDialog);
      });
    }, [
      mdApiRef,
      options,
      stateValues?.initialVariables,
      stateValues?.dialogCache,
      overrideData,
      initialVariables,
    ]);
  };

  const result = {
    run: runDialog,
    options,
    stateValues,
    instance: mergedInstance,
  } as unknown as ReturnValue;

  if (stateValues?.dialogCache) {
    mdApiRef.current.dialogsCache.set(dialogKey, result);
  }

  return result;
}

export interface Register {}
export type DialogKey = Register extends {
  dialogKey: infer TDialogKey;
}
  ? TDialogKey extends ReadonlyArray<unknown>
    ? TDialogKey
    : TDialogKey extends Array<unknown>
      ? TDialogKey
      : ReadonlyArray<unknown>
  : ReadonlyArray<unknown>;

export type UseModalDialogRunCustomInstance<TVariables> = Record<
  string,
  (
    ...params: ModalDialogInstanceFnParams<TVariables>
  ) => Partial<ModalDialogDataOptions<TVariables, {}, false>> | void
>;

export interface UseModalDialogOptions<
  TDialogKey extends DialogKey = DialogKey,
  TVariables = null,
  CanBeFunctionalFields extends boolean = true,
> extends Partial<
    ModalDialogDataOptions<TVariables, {}, CanBeFunctionalFields>
  > {
  /**
   * The key for modal dialog, must be an array.
   */
  dialogKey: TDialogKey;
}

export interface UseModalDialogStateValues<
  TVariables = null,
  TInstance extends UseModalDialogRunCustomInstance<TVariables> = {},
> {
  /**
   * Defines the default variables for the dialog.
   */
  initialVariables?: TVariables;
  /**
   * Use to define custom instance.
   */
  instance?: TInstance;
  /**
   * If it's true, the dialog will only render for the first time.
   *
   * If it's true, this dialog will be cached by `dialogKey` and will only render when `dialogKey` changes.
   * @default false
   */
  dialogCache?: boolean;
}

export type UseModalDialogReturnValue<
  TDialogKey extends DialogKey = DialogKey,
  TVariables = null,
  TInstance extends UseModalDialogRunCustomInstance<TVariables> = {},
> = {
  /**
   * Runs the dialog to register in the `ModalDialogStore`.
   *
   * @param {UseModalDialogOptions} overrideData - Overrides the current dialog options data.
   * @param {TVariables} initialVariables - Overrides the current dialog default variables.
   */
  run: (
    overrideData?: Omit<
      UseModalDialogOptions<TDialogKey, TVariables>,
      "dialogKey"
    >,
    initialVariables?: TVariables,
  ) => void;
  /**
   * The options of current dialog.
   */
  options: UseModalDialogOptions<TDialogKey, TVariables>;
  /**
   * The state values of current dialog.
   */
  stateValues: UseModalDialogStateValues<TVariables, TInstance>;
  /**
   * Instance for open / close and custom instance.
   */
  instance: ModalDialogInstance<
    TVariables,
    TInstance extends Record<
      infer Key,
      (
        ...params: ModalDialogInstanceFnParams<TVariables>
      ) => Partial<ModalDialogDataOptions<TVariables>>
    >
      ? { [K in Key]: ModalDialogReturnInstanceFn<TVariables> }
      : {}
  >;
};
