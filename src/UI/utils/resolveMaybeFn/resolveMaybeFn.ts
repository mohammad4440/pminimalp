"use strict";

export type ResolveMaybeFn<TValue, TArgs extends any[]> =
  | ((...args: TArgs) => TValue)
  | TValue;

/**
 * Resolves a value from a selector.
 *
 * This utility checks if the provided `selector` is a function.
 * - If it is a function, it calls the function with the provided arguments and returns the result.
 * - If it is a static value, it returns the value directly.
 *
 * This is particularly useful when working with props, state selectors, or any dynamic value that
 * could either be a static value or a function returning a value.
 *
 * @typeParam TValue - The type of the value that the selector returns.
 * @typeParam TArgs - The tuple type of arguments to forward if the selector is a function.
 *
 * @param selector - The selector to resolve. Can be a function or a direct value.
 * @param args - The arguments to pass if the selector is a function.
 * @returns The resolved value from the selector or the static value.
 *
 * @example
 * // Static value
 * const staticValue = resolveMaybeFn(42);
 * console.log(staticValue); // Output: 42
 *
 * @example
 * // Function selector
 * const dynamicValue = resolveMaybeFn((x: number, y: number) => x + y, 10, 5);
 * console.log(dynamicValue); // Output: 15
 *
 * @example
 * // Using with component props
 * const sx = resolveMaybeFn({ color: "red" });
 * const dynamicSx = resolveMaybeFn((theme) => ({ color: theme.primary }), { primary: "blue" });
 */
export default function resolveMaybeFn<TValue, TArgs extends any[]>(
  selector: ResolveMaybeFn<TValue, TArgs>,
  ...args: TArgs
): TValue {
  return typeof selector === "function"
    ? (selector as (...args: TArgs) => TValue)(...args)
    : selector;
}
