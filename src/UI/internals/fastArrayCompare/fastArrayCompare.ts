"use strict";

/**
 * Compare two arrays faster.
 *
 * @param array1 - Array 1.
 * @param array2 - Array 2 to Equal.
 * @param comparer - Optional comparer to compare the values. Defaults to `Object.is`.
 * @returns `true` if arrays are equal, `false` otherwise.
 *
 * @example
 *
 * const array1 = ["apple", "mango"];
 * const array2 = ["apples", "mango"];
 *
 * console.log(fastArrayCompare(array1, array2)) // false
 */
export default function fastArrayCompare<T extends any>(
  array1: T,
  array2: T,
  comparer: (a: T, b: T) => boolean = (a, b) => Object.is(a, b)
): boolean {
  if (array1 === array2) return true;
  if (!Array.isArray(array1) || !Array.isArray(array2)) {
    return false;
  }
  return (
    array1.length === array2.length &&
    array1.every((value, index) => comparer(value, array2[index]))
  );
}
