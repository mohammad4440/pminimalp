"use strict";

import * as React from "react";
import StoreManager, { StoreState } from "@/UI/internals/StoreManager";
import { ModalDialogdialogProps } from "../RenderModalDialog";
import {
  ModalDialogCustomInstance,
  ModalDialogInstance,
  ModalDialogInstanceFnParams,
} from "./ModalDialogInstance";

export type ModalDialogDataOption<
  TVariables,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
  CanBeFunctionalField extends boolean = false,
  TResult = React.ReactNode,
> = CanBeFunctionalField extends true
  ?
      | ((
          ...params: ModalDialogInstanceFnParams<TVariables, TInstance>
        ) => TResult)
      | TResult
  : TResult;

export type ModalDialogDataOptions<
  TVariables = null,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
  CanBeFunctionalFields extends boolean = true,
> = {
  /**
   * The title of the ModalDialog
   */
  title: ModalDialogDataOption<TVariables, TInstance, CanBeFunctionalFields>;
  /**
   * The content of the ModalDialog
   */
  content: ModalDialogDataOption<TVariables, TInstance, CanBeFunctionalFields>;
  /**
   * The actions of the ModalDialog
   */
  actions: ModalDialogDataOption<TVariables, TInstance, CanBeFunctionalFields>;
  /**
   * The Props forward to Dialog component.
   */
  props: ModalDialogDataOption<
    TVariables,
    TInstance,
    CanBeFunctionalFields,
    ModalDialogdialogProps
  >;
};

export interface ModalDialog<
  TVariables = null,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
  CanBeFunctionalFields extends boolean = true,
> {
  data: ModalDialogDataOptions<TVariables, TInstance, CanBeFunctionalFields>;
  variables: TVariables;
  dialogProps: ModalDialogdialogProps;
  instance: ModalDialogInstance<TVariables, TInstance>;
  isCached: boolean;
}

export type ModalDialogStoreState<
  TVariables = null,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
  CanBeFunctionalFields extends boolean = true,
> = {
  dialogs: Map<
    string,
    ModalDialog<TVariables, TInstance, CanBeFunctionalFields>
  >;
};

export default class ModalDialogStore extends StoreManager<ModalDialogStoreState> {}
