"use strict";

import * as React from "react";
import { isValidElementType } from "react-is";

// https://github.com/sindresorhus/is-plain-obj/blob/main/index.js
export function isPlainObject(
  item: unknown,
): item is Record<keyof any, unknown> {
  if (typeof item !== "object" || item === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(item);
  return (
    (prototype === null ||
      prototype === Object.prototype ||
      Object.getPrototypeOf(prototype) === null) &&
    !(Symbol.toStringTag in item) &&
    !(Symbol.iterator in item)
  );
}
function deepClone(source: unknown) {
  if (
    React.isValidElement(source) ||
    isValidElementType(source) ||
    !isPlainObject(source)
  ) {
    return source;
  }

  const output = {};
  Object.keys(source).forEach((key) => {
    (output as any)[key] = deepClone(source[key]);
  });
  return output;
}

export interface DeepmergeOptions {
  clone?: boolean;
}
/**
 * Merge objects deeply.
 * It will shallow copy React elements.
 *
 * If `options.clone` is set to `false` the source object will be merged directly into the target object.
 *
 * @example
 * ```ts
 * deepmerge({ a: { b: 1 }, d: 2 }, { a: { c: 2 }, d: 4 });
 * // => { a: { b: 1, c: 2 }, d: 4 }
 * ````
 *
 * @param target The target object.
 * @param source The source object.
 * @param options The merge options.
 * @param options.clone Set to `false` to merge the source object directly into the target object.
 * @returns The merged object.
 */
export default function deepmerge<T, S>(
  target: T,
  source: S,
  options: DeepmergeOptions = { clone: true },
): T {
  const output: T = options.clone
    ? {
        ...target,
      }
    : target;

  if (isPlainObject(target) && isPlainObject(source)) {
    Object.keys(source).forEach((key: string) => {
      if (
        React.isValidElement(source[key]) ||
        isValidElementType(source[key])
      ) {
        (output as any)[key] = source[key];
      } else if (
        isPlainObject(source[key]) &&
        // Avoid prototype pollution
        Object.prototype.hasOwnProperty.call(target, key) &&
        isPlainObject(target[key])
      ) {
        // Since `output` is a clone of `target` and we have narrowed `target` in this block we can cast to the same type.
        (output as any)[key] = deepmerge(target[key], source[key], options);
      } else if (options.clone) {
        (output as any)[key] = isPlainObject(source[key])
          ? deepClone(source[key])
          : source[key];
      } else {
        (output as any)[key] = source[key];
      }
    });
  }

  return output;
}

export type BrowserNativeObject = Date | FileList | File;
export type BrowserNativeObjectWithMapSet =
  | Date
  | FileList
  | File
  | Map<any, any>
  | Set<any>
  | WeakMap<any, any>
  | WeakSet<any>;
export type ExtractObjects<T> = T extends infer U
  ? U extends object
    ? U
    : never
  : never;
export type DeepPartial<T> = T extends BrowserNativeObject
  ? T
  : {
      [K in keyof T]?: ExtractObjects<T[K]> extends never
        ? T[K]
        : DeepPartial<T[K]>;
    };

export type DeepPartialSkipMapSet<T> = T extends BrowserNativeObjectWithMapSet
  ? T
  : {
      [K in keyof T]?: ExtractObjects<T[K]> extends never
        ? T[K]
        : DeepPartialSkipMapSet<T[K]>;
    };

export type DeepPartialSkipArrayKey<T> = T extends BrowserNativeObject
  ? T
  : T extends ReadonlyArray<any>
    ? {
        [K in keyof T]: DeepPartialSkipArrayKey<T[K]>;
      }
    : {
        [K in keyof T]?: DeepPartialSkipArrayKey<T[K]>;
      };

/**
 * Merges the objects.
 * @template A - The target Object.
 * @template B - The source Object.
 * @template Override - If it's true the source object will be full overridden on target.
 * @returns merged object.
 */
export type DeepMerge<A, B, Override extends boolean = false> = {
  [K in keyof A | keyof B]?: K extends keyof A & keyof B
    ? [A[K], B[K]] extends [object, object]
      ? DeepMerge<A[K], B[K], Override>
      : Override extends true
        ? B[K]
        : A[K] | B[K]
    : K extends keyof A
      ? A[K]
      : K extends keyof B
        ? B[K]
        : never;
};
