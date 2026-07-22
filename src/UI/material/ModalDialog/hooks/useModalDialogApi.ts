"use client";

import * as React from "react";
import ModalDialogApiContext from "../ModalDialogApiContext";
import ContextError from "@/UI/utils/ContextError";
import ModalDialogStore, { ModalDialogApiMethods } from "../store";
import { UseModalDialogReturnValue } from "./features";

/**
 * Custom hook to access store and apiMethods of ModalDialog.
 */
export function useModalDialogApi(): UseModalDialogApiReturnValue {
  const context = React.useContext(ModalDialogApiContext);

  if (context == null) {
    throw new ContextError("useModalDialogApi", "ModalDialogProvider");
  }

  return context as UseModalDialogApiReturnValue;
}

export interface UseModalDialogApi extends ModalDialogApiMethods {
  state: ModalDialogStore["state"];
  /**
   * The store of ModalDialog.
   */
  store: ModalDialogStore;
  setState: ModalDialogStore["update"];
  register: (methods: Partial<ModalDialogApiMethods>) => void;
  /**
   * Dialogs cache used for useModalDialog.
   */
  dialogsCache: Map<string, UseModalDialogReturnValue<any, any, any>>;
}

export type UseModalDialogApiReturnValue = React.RefObject<UseModalDialogApi>;
