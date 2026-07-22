"use strict";

import { prefixClassUPC } from "../generateUtilityClass";

/**
 * Convert a normal string to a capitalize string
 *
 * @param {string} string - String to convert.
 * @param {boolean} upperCaseOnlyFirstLetter - If it's true, upperCase only first letter.
 * @returns {string} Capitalized string.
 *
 * @example
 *
 * const text = "lorem ipsum dolor sit amet consectetur adipisicing elit."
 * console.log(capitalize(text))
 *
 * Output: "Lorem Ipsum Dolor Sit Amet Consectetur Adipisicing Elit."
 *
 * // OR upperCaseOnlyFirstLetter
 *
 * console.log(capitalize(text, true))
 * Output: "Lorem ipsum dolor sit amet consectetur adipisicing elit"
 */
export default function capitalize(
  str: string,
  upperCaseOnlyFirstLetter: boolean = false,
): string {
  if (typeof str !== "string") {
    throw new Error(
      `${prefixClassUPC}: "capitalize(${str})" expects a string argument.`,
    );
  }

  if (upperCaseOnlyFirstLetter) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  const words = str.split(" ");
  const result = words?.map(
    (elm) => elm.charAt(0).toUpperCase() + elm.toLowerCase().slice(1),
  );

  return result?.join(" ");
}
