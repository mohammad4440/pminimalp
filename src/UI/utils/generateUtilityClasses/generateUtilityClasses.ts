"use strict";

import capitalize from "../capitalize";
import generateUtilityClass, {
  ClassNameFormatter,
  prefixClassUPC,
} from "../generateUtilityClass";

/**
 * The Utility classes generator of component.
 *
 * @param {string} componentName - Defines the componentName for each slot.
 * @param {T[]} slots - Defines the component slots.
 * @param {ClassNameFormatter} formatter - The formatter of the `componentName`, `globalStatePrefix` and `slots` classes, as function.
 * @param {string} globalStatePrefix - Global Prefix state use for globalStateClasses.
 * @returns {Record<T, string>} - classes object.
 *
 * @example
 * const componentClasses = generateUtilityClasses<ComponentClassesKey>("Button", ["root", "item", "active" // active is global state
 * ]),
 *
 * console.log(componentClasses);
 * Output: { root: "Button__root", item: "Button__item", item: "active" }
 *
 * @example // FormatClasses
 * const componentClasses = generateUtilityClasses<ComponentClassesKey>("Button", ["root", "item", "active" // active is global state
 * ], (key, value) => `${key}-${value}`),
 *
 * console.log(componentClasses);
 * Output: { root: "Button-root", item: "Button-item", item: "active" }
 */
export default function generateUtilityClasses<T extends string>(
  componentName: string,
  slots: T[],
  formatter: ClassNameFormatter = (key, value) => `${key}__${value}`,
  globalStatePrefix: string = capitalize(prefixClassUPC)
): Record<T, string> {
  const result = {} as Record<T, string>;

  slots?.forEach((slot) => {
    result[slot] = generateUtilityClass(
      componentName,
      slot,
      formatter,
      globalStatePrefix
    );
  });

  return result;
}
