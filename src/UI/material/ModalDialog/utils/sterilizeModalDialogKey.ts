"use strict";

import { prefixClassUPC } from "@/UI/utils/generateUtilityClass";
import { DialogKey } from "../hooks";

export function sterilizeModalDialogKey<TDialogKey extends DialogKey>(
  name: string,
  dialogKey: TDialogKey,
  type: "hook" | "instance" = "hook",
): string {
  if (!Array.isArray(dialogKey)) {
    throw new Error(
      [
        `${prefixClassUPC}: In ModalDialog component (${name}) ${type} requires a dialogKey property an array.`,
        `A dialog was provided an unknown dialogKey prop: ${JSON.stringify(dialogKey)} into ${name} ${type}`,
      ].join("\n"),
    );
  }

  return JSON.stringify(dialogKey);
}
