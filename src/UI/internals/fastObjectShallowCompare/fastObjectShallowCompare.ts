"use strict";

/**
 * Fast shallow compare for objects.
 *
 * @param a - The first value.
 * @param b - The second value.
 * @param comparer - Optional comparer to compare the values. Defaults to `Object.is`.
 * @returns `true` if objects are equal, `false` otherwise.
 */
export default function fastObjectShallowCompare<
  T extends Record<string, any> | null,
>(
  a: T,
  b: T,
  comparer: (a: T, b: T) => boolean = (a, b) => Object.is(a, b)
): boolean {
  if (a === b) {
    return true;
  }
  if (!(a instanceof Object) || !(b instanceof Object)) {
    return false;
  }
  let aLength = 0;
  let bLength = 0;

  /* eslint-disable guard-for-in */
  for (const key in a) {
    aLength += 1;
    if (!comparer(a[key], b[key])) {
      return false;
    }
    if (!(key in b)) {
      return false;
    }
  }

  /* eslint-disable-next-line @typescript-eslint/naming-convention, @typescript-eslint/no-unused-vars */
  for (const _ in b) {
    bLength += 1;
  }
  return aLength === bLength;
}
