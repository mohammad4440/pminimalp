"use strict";

const __ui = "Refined Adaptive UI";

export const prefixClass = "Rui";
export const prefixClassUPC = "RUI";

export const globalStateClasses = {
  active: "active",
  checked: "checked",
  completed: "completed",
  disabled: "disabled",
  error: "error",
  expanded: "expanded",
  focused: "focused",
  focusVisible: "focusVisible",
  open: "open",
  readOnly: "readOnly",
  required: "required",
  selected: "selected",
};

/**
 *  The Utility class generator.
 *
 * @param {string} componentName - Defines the componentName.
 * @param {string} slot - The slot of component.
 * @param {ClassNameFormatter} formatter - The formatter of the `componentName`, `globalStatePrefix` and `slots` classes, as function.
 * @param {string} globalStatePrefix - Global Prefix state use for globalStateClasses.
 * @returns - (componentName + slot) | (globalStatePrefix + slot).
 *
 * @example
 *
 * const className = generateUtilityClass("Button", "root")
 * console.log(className) // "Button__root"
 *
 * @example
 *
 * const className = generateUtilityClass("Button", "active") // active is global state
 * console.log(className) // "Button__root"
 *
 * @example // formatter
 *
 * const className = generateUtilityClass("Button", "root", (key, value) => `${key}-${value}`)
 * console.log(className) // "Button-root"
 */
export default function generateUtilityClass(
  componentName: string,
  slot: string,
  formatter: ClassNameFormatter = (key, value) => `${key}__${value}`,
  globalStatePrefix: string = prefixClassUPC,
): string {
  const globalStateClass =
    globalStateClasses[slot as keyof typeof globalStateClasses];

  return globalStateClass
    ? formatter(globalStatePrefix, globalStateClass)
    : formatter(componentName, slot);
}
export function isGlobalState(slot: string): boolean {
  return (
    globalStateClasses[slot as keyof typeof globalStateClasses] !== undefined
  );
}

export type ClassNameFormatter = (key: string, value: string) => string;
export type GlobalStateSlot = keyof typeof globalStateClasses;
