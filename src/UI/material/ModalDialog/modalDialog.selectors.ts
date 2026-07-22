import {
  createRootSelector,
  createSelector,
} from "../../internals/StoreManager";
import { MdOutputSelector, MdSelectorApi } from "./hooks";
import { ModalDialog, ModalDialogStoreState } from "./store";

const selectorModalDialogState = createRootSelector<
  MdSelectorApi,
  ModalDialogStoreState
>((state) => state);

/**
 * Get the dialogs state.
 * @returns {ModalDialogStoreState["dialogs"]} All dialogs.
 */
export const selectorDialogsState = createSelector(
  selectorModalDialogState,
  (state) => state.dialogs,
);

/**
 * Get the keys of all dialogs.
 * @returns {MapIterator<string>} Keys of all dialogs.
 */
export const selectorDialogsKeys = createSelector(
  selectorDialogsState,
  (dialogs) => Array.from(dialogs.keys()),
);

/**
 * Checks a dialogKey that is present or not.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns {boolean} `true` if dialogKey is present, `false`.
 */
export const selectorIsDialogKeyPresent = createSelector(
  selectorDialogsState,
  (dialogState, key: string) => dialogState.has(key),
);

/**
 * Get the a specific dialog by key.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns {ModalDialog} The dialog state.
 */
export const selectorDialogByKey = createSelector(
  selectorDialogsState,
  (dialogs, key: string) => dialogs?.get(key),
);

/* --------------------
   Dialog State Options
   -------------------- */

/**
 * Get the dialog `data` by key.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns {ModalDialog["data"]} The dialog data.
 */
export const selectorDialogStateDataByKey = createSelector(
  selectorDialogByKey,
  (dialog) => dialog?.data,
) as unknown as MdOutputSelector<ModalDialogStoreState, string, ModalDialog["data"]>;

/**
 * Get the dialog `variables` by key.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns The dialog variables.
 */
export const selectorDialogStateVariablesByKey = createSelector(
  selectorDialogByKey,
  (dialog) => dialog?.variables,
) as unknown as MdOutputSelector<ModalDialogStoreState, string, unknown>;

/**
 * Get the dialog `dialogProps` by key.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns {ModalDialog["dialogProps"]} The dialog state dialogProps.
 */
export const selectorDialogStateDialogPropsByKey = createSelector(
  selectorDialogByKey,
  (dialog) => dialog?.dialogProps,
) as unknown as MdOutputSelector<
  ModalDialogStoreState,
  string,
  ModalDialog["dialogProps"]
>;

/**
 * Get the dialog `instance` by key.
 * @param {string} key The sterilized dialogKey by `sterilizeModalDialogKey`.
 * @returns {ModalDialog["instance"]} The dialog state instance.
 */
export const selectorDialogStateInstanceByKey = createSelector(
  selectorDialogByKey,
  (dialog) => dialog?.instance,
) as unknown as MdOutputSelector<
  ModalDialogStoreState,
  string,
  ModalDialog["instance"]
>;
