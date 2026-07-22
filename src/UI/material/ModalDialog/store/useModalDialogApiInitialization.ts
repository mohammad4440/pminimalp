"use client";
import * as React from "react";
import ModalDialogStore, { ModalDialogStoreState } from "./ModalDialogStore";
import { createModalDialogApiMethods } from "./createModalDialogApiMethods";
import { prefixClass } from "../../../utils/generateUtilityClass";
import {
  UseModalDialogApi,
  UseModalDialogApiReturnValue,
} from "../hooks/useModalDialogApi";
import { useModalDialogApiMethod } from "../hooks/utils/useModalDialogApiMethod";

let globalId = 0;

export function useModalDialogApiInitialization(): UseModalDialogApiReturnValue {
  const modalDialogApiRef = React.useRef(
    null,
  ) as unknown as UseModalDialogApiReturnValue;

  if (modalDialogApiRef.current == null) {
    const state: ModalDialogStoreState = {
      dialogs: new Map(),
    };

    const register = (methods: Record<string, (...args: any) => void>) => {
      Object.keys(methods).forEach((methodName) => {
        const method = methods[methodName];
        const currentMethod = (
          modalDialogApiRef.current as Record<string, any>
        )[methodName];
        if (currentMethod?.spying === true) {
          currentMethod.target = method;
        } else {
          (modalDialogApiRef.current as Record<string, any>)[methodName] =
            method;
        }
      });
    };

    const Store = ModalDialogStore.create(state, {
      __cacheKey__: {
        id: `${prefixClass}-ModalDialog-cache-Id-${globalId}`,
      },
      onUpdate: ({ newState }) => {
        modalDialogApiRef.current.state = newState;
      },
    });
    const setState = Store.update;

    modalDialogApiRef.current = {
      state,
      store: Store,
      setState,
      register,
      dialogsCache: new Map(),
    } as UseModalDialogApi;

    globalId += 1;
  }

  const apiMethods = createModalDialogApiMethods(modalDialogApiRef);
  useModalDialogApiMethod(modalDialogApiRef, apiMethods);

  return modalDialogApiRef;
}
