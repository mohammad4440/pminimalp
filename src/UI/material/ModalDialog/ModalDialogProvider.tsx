"use client";

import * as React from "react";
import { useModalDialogApiInitialization } from "./store/useModalDialogApiInitialization";
import ModalDialogApiContext from "./ModalDialogApiContext";
import RenderModalDialog from "./RenderModalDialog";

const ModalDialogProvider = React.memo((props: ModalDialogProviderProps) => {
  const { children } = props;
  const modalDialogApi = useModalDialogApiInitialization();

  return (
    <ModalDialogApiContext.Provider value={modalDialogApi}>
      {children}
      <RenderModalDialog />
    </ModalDialogApiContext.Provider>
  );
});

export interface ModalDialogProviderProps {
  children: React.ReactNode;
}

export default ModalDialogProvider;
