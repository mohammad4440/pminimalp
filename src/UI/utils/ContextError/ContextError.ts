"use strict";
import { prefixClassUPC } from "../generateUtilityClass";

/**
 * Throws the formatted context error msg.
 *
 * @param hookName - Hook name.
 * @param contextName - Context or Provider name.
 * @returns The formatted context `Error` msg.
 */
class ContextError extends Error {
  constructor(hookName: string, contextName: string) {
    const message = [
      `${prefixClassUPC}: \`${hookName}\` hook must used within ${contextName} component.`,
      `It looks like you have used the \`${hookName}\` hook outside ${contextName} component.`,
    ].join("\n");

    super(message);
    this.name = `${prefixClassUPC}-ContextError`;
  }
}

export default ContextError;
