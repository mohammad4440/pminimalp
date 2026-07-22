"use client";

import * as React from "react";
import { UseModalDialogApiReturnValue } from "./hooks";

const ModalDialogApiContext =
  React.createContext<UseModalDialogApiReturnValue | null>(null);

if (process.env.NODE_ENV !== "production") {
  ModalDialogApiContext.displayName = "ModalDialogApiContext";
}

export default ModalDialogApiContext;
