"use strict";

import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { ModalDialogInstance, ModalDialog } from "../store";
import { ModalDialogdialogProps } from "../RenderModalDialog";
import {
  UseModalDialogApiReturnValue,
  UseModalDialogRunCustomInstance,
} from "../hooks";

const createModalDialogOpenAndClose =
  (mdApiRef: UseModalDialogApiReturnValue, dialogKey: string) =>
  <TVariables>(
    vars:
      | TVariables
      | ((prevVariables: TVariables) => TVariables) = null as TVariables,
    dialogProps:
      | ModalDialogdialogProps
      | ((
          prevDialogProps: ModalDialogdialogProps,
        ) => ModalDialogdialogProps) = {},
    open: boolean,
  ) => {
    mdApiRef.current.setState((state) => {
      const prevValue = state.dialogs.get(dialogKey);
      const options = {
        ...prevValue,
        ...(vars && vars !== null
          ? {
              variables: resolveMaybeFn(
                vars,
                prevValue?.variables as TVariables,
              ) as null | undefined,
            }
          : {}),
        dialogProps: {
          ...(dialogProps
            ? resolveMaybeFn(dialogProps, prevValue?.dialogProps ?? {})
            : prevValue?.dialogProps),
          open,
        },
      } as ModalDialog;

      state.dialogs.set(dialogKey, options);
    });
  };

export function createModalDialogInstance<TVariables>(params: {
  mdApiRef: UseModalDialogApiReturnValue;
  dialogKey: string;
}): ModalDialogInstance<TVariables> {
  const { mdApiRef, dialogKey } = params;
  const proceedOpenAndClose = createModalDialogOpenAndClose(
    mdApiRef,
    dialogKey,
  );

  const instance: ModalDialogInstance<TVariables> = {
    open: (vars, dialogProps) => {
      proceedOpenAndClose(vars, dialogProps, true);
    },
    close: (vars, dialogProps) => {
      proceedOpenAndClose(vars, dialogProps, false);
    },
    setVariables: (vars) => {
      if (vars)
        mdApiRef.current.setState((state) => {
          const prevState = state.dialogs.get(dialogKey);

          state.dialogs.set(dialogKey, {
            ...prevState,
            variables: resolveMaybeFn(vars, prevState?.variables as TVariables),
          } as ModalDialog);
        });
    },
    setDialogProps: (props) => {
      if (props)
        mdApiRef.current.setState((state) => {
          const prevState = state.dialogs.get(dialogKey);

          state.dialogs.set(dialogKey, {
            ...prevState,
            dialogProps: resolveMaybeFn(
              props,
              prevState?.dialogProps as ModalDialogdialogProps,
            ),
          } as ModalDialog);
        });
    },
  };

  return instance as ModalDialogInstance<TVariables>;
}

export function resolveModalDialogCustomInstance<
  TVariables,
  TInstance extends UseModalDialogRunCustomInstance<TVariables>,
>(params: {
  mdApiRef: UseModalDialogApiReturnValue;
  dialogKey: string;
  initialInstance: ModalDialogInstance<TVariables>;
  customInstance: TInstance;
}) {
  const { mdApiRef, dialogKey, initialInstance, customInstance } = params;

  const resolvedCustomInstance = {} as Record<string, any>;

  if (customInstance)
    Object.keys(customInstance).forEach((key) => {
      const overrideOts = customInstance[key];

      resolvedCustomInstance[key] = ((vars: any, dialogProps: object) => {
        const state = mdApiRef.current.store.getSnapshot();
        const prevState = state.dialogs.get(dialogKey);

        const resolvedDialogProps = resolveMaybeFn(
          dialogProps,
          prevState?.dialogProps,
        );
        const resolvedVars = resolveMaybeFn(vars, prevState?.variables);

        const data = overrideOts(
          resolvedDialogProps ?? prevState?.dialogProps,
          resolvedVars ?? prevState?.variables,
          initialInstance,
          mdApiRef,
        );

        mdApiRef.current.setState((state) => {
          state.dialogs.set(dialogKey, {
            ...prevState,
            data: {
              ...prevState?.data,
              ...data,
            },
            dialogProps: resolvedDialogProps,
            variables: resolvedVars,
          } as ModalDialog);
        });

        return data;
      }) as any;
    });

  return resolvedCustomInstance;
}
