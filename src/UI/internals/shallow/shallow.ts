"use strict";

export const defaultCompare = Object.is;
const isIterable = (obj: object) => Symbol.iterator in obj;
const hasIterableEntries = (value: any) =>
  // HACK: avoid checking entries type
  "entries" in value;

const compareEntries = (
  valueA: any,
  valueB: any,
  comparer = defaultCompare
) => {
  const mapA = valueA instanceof Map ? valueA : new Map(valueA.entries());
  const mapB = valueB instanceof Map ? valueB : new Map(valueB.entries());
  if (mapA.size !== mapB.size) {
    return false;
  }
  for (const [key, value] of mapA) {
    if (!mapB.has(key) || !comparer(value, mapB.get(key))) {
      return false;
    }
  }
  return true;
};

const compareIterables = (
  valueA: any,
  valueB: any,
  comparer = defaultCompare
) => {
  const iteratorA = valueA[Symbol.iterator]();
  const iteratorB = valueB[Symbol.iterator]();
  let nextA = iteratorA.next();
  let nextB = iteratorB.next();
  while (!nextA.done && !nextB.done) {
    if (!comparer(nextA.value, nextB.value)) {
      return false;
    }
    nextA = iteratorA.next();
    nextB = iteratorB.next();
  }
  return !!nextA.done && !!nextB.done;
};

/**
 * Compares two values safely.
 *
 * @param valueA - Value A.
 * @param valueB - Value B.
 * @param comparer - Optional comparer to compare the values. Defaults to `Object.is`.
 * @returns `true` if values are equal, `false` otherwise.
 */
export function shallowCompare<T>(
  valueA: T,
  valueB: T,
  comparer: (a: T, b: T) => boolean = defaultCompare
): boolean {
  if (Object.is(valueA, valueB)) {
    return true;
  }
  if (
    typeof valueA !== "object" ||
    valueA === null ||
    typeof valueB !== "object" ||
    valueB === null
  ) {
    return false;
  }
  if (Object.getPrototypeOf(valueA) !== Object.getPrototypeOf(valueB)) {
    return false;
  }

  if (isIterable(valueA) && isIterable(valueB)) {
    if (hasIterableEntries(valueA) && hasIterableEntries(valueB)) {
      return compareEntries(valueA, valueB, comparer);
    }
    return compareIterables(valueA, valueB, comparer);
  }

  if (valueA.constructor === RegExp) {
    return (
      (valueA as any).source === (valueB as any).source &&
      (valueA as any).flags === (valueB as any).flags
    );
  }
  if (valueA.valueOf !== Object.prototype.valueOf) {
    return valueA.valueOf() === valueB.valueOf();
  }
  if (valueA.toString !== Object.prototype.toString) {
    return valueA.toString() === valueB.toString();
  }
  return compareEntries(
    { entries: () => Object.entries(valueA) },
    { entries: () => Object.entries(valueB) },
    comparer
  );
}

/**
 * Compares two values deeply.
 *
 * This will compare values deeper in objects or arrays.
 *
 * @param valueA - Value A.
 * @param valueB - Value B.
 * @returns `true` if values are equal, `false` otherwise.
 */
export function deepShallowCompare<T>(valueA: T, valueB: T): boolean {
  if (Object.is(valueA, valueB)) {
    return true;
  }
  if (
    typeof valueA !== "object" ||
    valueA === null ||
    typeof valueB !== "object" ||
    valueB === null
  ) {
    return false;
  }
  if (Object.getPrototypeOf(valueA) !== Object.getPrototypeOf(valueB)) {
    return false;
  }

  if (isIterable(valueA) && isIterable(valueB)) {
    if (hasIterableEntries(valueA) && hasIterableEntries(valueB)) {
      return compareEntries(valueA, valueB, deepShallowCompare);
    }
    return compareIterables(valueA, valueB, deepShallowCompare);
  }

  if (valueA.constructor === RegExp) {
    return (
      (valueA as any).source === (valueB as any).source &&
      (valueA as any).flags === (valueB as any).flags
    );
  }
  if (valueA.valueOf !== Object.prototype.valueOf) {
    return valueA.valueOf() === valueB.valueOf();
  }
  if (valueA.toString !== Object.prototype.toString) {
    return valueA.toString() === valueB.toString();
  }
  return compareEntries(
    { entries: () => Object.entries(valueA) },
    { entries: () => Object.entries(valueB) },
    deepShallowCompare
  );
}
