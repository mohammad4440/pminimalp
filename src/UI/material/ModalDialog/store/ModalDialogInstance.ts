import { ModalDialogdialogProps } from "../RenderModalDialog";
import { UseModalDialogApiReturnValue } from "../hooks/useModalDialogApi";

/**
 * The useModalDialog instance `params` as array.
 */
export type ModalDialogInstanceFnParams<
  TVariables = null,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
> = [
  props: ModalDialogdialogProps,
  variables: TVariables,
  instance: ModalDialogInstance<TVariables, TInstance>,
  mdApiRef: UseModalDialogApiReturnValue,
];

/**
 * The modal dialog return instance `params` as object.
 */
export type ModalDialogReturnInstanceFnParams<TVariables = null> = {
  variables: TVariables | ((prevVariables: TVariables) => TVariables);
  dialogProps:
    | ModalDialogdialogProps
    | ((prevDialogProps: ModalDialogdialogProps) => ModalDialogdialogProps);
};

export type ModalDialogReturnInstanceFn<TVariables = null> = (
  /**
   * The variables of modal dialog - To set the default variables pass as `null`.
   */
  variables?: ModalDialogReturnInstanceFnParams<TVariables>["variables"],
  /**
   * Optional dialogProps for dialog.
   */
  dialogProps?: ModalDialogReturnInstanceFnParams<TVariables>["dialogProps"]
) => void;

export type ModalDialogCustomInstance<TVariables = null> = Record<
  string,
  ModalDialogReturnInstanceFn<TVariables>
>;

export type ModalDialogInstance<
  TVariables = null,
  TInstance extends ModalDialogCustomInstance<TVariables> = {},
> = TInstance & {
  /**
   * Use to open the modal dialog.
   *
   * @param variables - The variables of modal dialog - To set the default variables pass as "default" to the parameter.
   * @param dialogProps - Optional dialogProps for dialog.
   */
  open: ModalDialogReturnInstanceFn<TVariables>;
  /**
   * Use to close the modal dialog.
   *
   * @param variables - The variables of modal dialog.
   * @param dialogProps - Optional dialogProps for dialog.
   */
  close: ModalDialogReturnInstanceFn<TVariables>;
  /**
   * Use to set variables for modal dialog.
   *
   * @param variables - The variables to set.
   */
  setVariables: (
    variables: ModalDialogReturnInstanceFnParams<TVariables>["variables"]
  ) => void;
  /**
   * Use to set custom dialogProps for modal dialog.
   *
   * @param props - The props to set.
   */
  setDialogProps: (
    props: ModalDialogReturnInstanceFnParams["dialogProps"]
  ) => void;
};
