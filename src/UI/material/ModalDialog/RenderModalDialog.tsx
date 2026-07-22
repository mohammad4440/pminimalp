"use client";

import * as React from "react";
import { useModalDialogApi } from "./hooks/useModalDialogApi";
import {
  selectorDialogByKey,
  selectorDialogsKeys,
} from "./modalDialog.selectors";
import Dialog, { DialogProps } from "@mui/material/Dialog";
import DialogTitle, { DialogTitleProps } from "@mui/material/DialogTitle";
import DialogContent, { DialogContentProps } from "@mui/material/DialogContent";
import DialogActions, { DialogActionsProps } from "@mui/material/DialogActions";
import mergeProps, { shouldForwardField } from "@/UI/utils/mergeProps";
import { useModalDialogStateResolver } from "./hooks/utils/useModalDialogStateResolver";
import fastArrayCompare from "@/UI/internals/fastArrayCompare";
import { useMdSelector } from "./hooks/utils/useMdSelector";
import { ModalDialog } from "./store/ModalDialogStore";

const ModalDialogComponent = React.memo(
  ({ dialogKey }: { dialogKey: string }) => {
    const mdApiRef = useModalDialogApi();
    const dialogState = useMdSelector(
      mdApiRef,
      selectorDialogByKey,
      dialogKey,
    ) as ModalDialog;

    const dialog = useModalDialogStateResolver(mdApiRef, dialogState);

    const dialogProps = mergeProps([
      dialogState?.dialogProps,
      dialog.props,
    ]) as ModalDialogdialogProps;

    return (
      <Dialog
        open={false}
        fullWidth={true}
        maxWidth={"xs"}
        {...shouldForwardField(
          dialogProps,
          (prop) =>
            prop !== "titleProps" &&
            prop !== "contentProps" &&
            prop !== "actionsProps",
        )}
      >
        {dialog.title && (
          <DialogTitle {...dialogProps?.titleProps}>{dialog.title}</DialogTitle>
        )}
        {dialog.content && (
          <DialogContent {...dialogProps?.contentProps}>
            {dialog.content}
          </DialogContent>
        )}
        {dialog.actions && (
          <DialogActions {...dialogProps?.actionsProps}>
            {dialog.actions}
          </DialogActions>
        )}
      </Dialog>
    );
  },
);

const RenderModalDialog = React.memo(() => {
  const mdApiRef = useModalDialogApi();
  const dialogsKeys = useMdSelector(
    mdApiRef,
    selectorDialogsKeys,
    undefined,
    fastArrayCompare as (a: any, b: any) => boolean,
  );

  const modalDialogsReturn = React.useMemo(
    () =>
      dialogsKeys.map((key) => (
        <ModalDialogComponent key={key} dialogKey={key} />
      )),
    [dialogsKeys],
  );

  return modalDialogsReturn;
});

export interface ModalDialogdialogProps extends Partial<DialogProps> {
  /**
   * Props forward to DialogTitle component.
   */
  titleProps?: DialogTitleProps;
  /**
   * Props forward to DialogContent component.
   */
  contentProps?: DialogContentProps;
  /**
   * Props forward to DialogActions component.
   */
  actionsProps?: DialogActionsProps;
}

export default RenderModalDialog;
