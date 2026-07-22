import * as React from "react";
import { StyledComponentProps } from "@/UI/styles/styled";

export type EventHandlers = Record<string, React.EventHandler<any>>;
export interface SlotCommonProps extends Pick<StyledComponentProps, "sx"> {
  /**
   * Either a string to use a HTML element or a component.
   */
  component?: React.ElementType;
}

/**
 * Use for a slotProps components
 */
export type SlotProps<
  TSlotComponent extends React.ElementType,
  TOverrides = {},
  TOwnerState = null,
> = TOwnerState extends null
  ? Partial<React.ComponentPropsWithRef<TSlotComponent>> &
      SlotCommonProps &
      TOverrides
  :
      | (Partial<React.ComponentPropsWithRef<TSlotComponent>> &
          SlotCommonProps &
          TOverrides)
      | ((
          ownerState: TOwnerState,
        ) => Partial<React.ComponentPropsWithRef<TSlotComponent>> &
          SlotCommonProps &
          TOverrides);

/**
 * Extracts props if the slotProps an ownerState fn.
 */
export type ExtractSlotPropsWithoutOwnerState<
  TSlotProps extends SlotProps<any, any, any>,
> =
  TSlotProps extends SlotProps<infer Component, infer Overrides, any>
    ? Partial<React.ComponentPropsWithRef<Component>> &
        SlotCommonProps &
        Overrides
    : never;

/**
 * -------------------------------------------------------
 */

/**
 * Use the keys of `Slots` to make sure that K contains all of the keys.
 *
 * @example CreateSlotsAndSlotProps<{ root: React.ElementType, decorator: React.ElementType }, { root: ..., decorator: ... }>
 */
export type CreateSlotsAndSlotProps<
  Slots,
  SlotProps extends Record<keyof Slots, any>,
> = {
  /**
   * The components used for each slot inside.
   * @default {}
   */
  slots?: Partial<Slots>;
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: { [P in keyof SlotProps]?: SlotProps[P] };
};

// mui system ------------------------------------------------------------------------

/**
 * `T extends ConsistentWith<T, U>` means that where `T` has overlapping properties with
 * `U`, their value types do not conflict.
 *
 * @internal
 */
export type ConsistentWith<DecorationTargetProps, InjectedProps> = {
  [P in keyof DecorationTargetProps]: P extends keyof InjectedProps
    ? InjectedProps[P] extends DecorationTargetProps[P]
      ? DecorationTargetProps[P]
      : InjectedProps[P]
    : DecorationTargetProps[P];
};
/**
 * a function that takes {component} and returns a component that passes along
 * all the props to {component} except the {InjectedProps} and will accept
 * additional {AdditionalProps}
 */
export type PropInjector<InjectedProps, AdditionalProps = {}> = <
  C extends React.JSXElementConstructor<
    ConsistentWith<React.ComponentProps<C>, InjectedProps>
  >,
>(
  component: C,
) => React.JSXElementConstructor<
  DistributiveOmit<
    React.JSX.LibraryManagedAttributes<C, React.ComponentProps<C>>,
    keyof InjectedProps
  > &
    AdditionalProps
>;
/**
 * Remove properties `K` from `T`.
 * Distributive for union types.
 *
 * @internal
 */
export type DistributiveOmit<T, K extends keyof any> = T extends any
  ? Omit<T, K>
  : never;
/**
 * Generate a set of string literal types with the given default record `T` and
 * override record `U`.
 *
 * If the property value was `true`, the property key will be added to the
 * string union.
 *
 * @internal
 */
export type OverridableStringUnion<
  T extends string | number,
  U = {},
> = GenerateStringUnion<Overwrite<Record<T, true>, U>>;
/**
 * Like `T & U`, but using the value types from `U` where their properties overlap.
 *
 * @internal
 */
export type Overwrite<T, U> = DistributiveOmit<T, keyof U> & U;
type GenerateStringUnion<T> = Extract<
  { [Key in keyof T]: true extends T[Key] ? Key : never }[keyof T],
  string
>;

/**
 * Checks whether T1 can be exactly (mutually) assigned to T2
 * @typeParam T1 - type to check
 * @typeParam T2 - type to check against
 * ```
 * IfEquals<string, string> = true
 * IfEquals<'foo', 'foo'> = true
 * IfEquals<string, number> = false
 * IfEquals<string, number> = false
 * IfEquals<string, 'foo'> = false
 * IfEquals<'foo', string> = false
 * IfEquals<'foo' | 'bar', 'foo'> = boolean // 'foo' is assignable, but 'bar' is not (true | false) -> boolean
 * ```
 */
export type IfEquals<T, U, Y = true, N = false> =
  (<G>() => G extends T ? 1 : 2) extends <G>() => G extends U ? 1 : 2 ? Y : N;

/**
 * Simplifies the display of a type (without modifying it).
 * Taken from https://effectivetypescript.com/2022/02/25/gentips-4-display/
 */
export type Simplify<T> = T extends Function ? T : { [K in keyof T]: T[K] };

/**
 * Changes the properties K from T to required
 */
export type PartiallyRequired<T, K extends keyof T> = DistributiveOmit<T, K> & {
  [P in K]-?: T[P];
};

/**
 * Removes first element from T array.
 */
export type Tail<T extends any[]> = T extends [any, ...infer R] ? R : never;

/**
 * Checks whether the type is any
 * @typeParam T - type which may be any
 * ```
 * IsAny<any> = true
 * IsAny<string> = false
 * ```
 */
export type IsAny<T> = 0 extends 1 & T ? true : false;

/**
 * Checks whether the type is never
 * @typeParam T - type which may be never
 * ```
 * IsNever<never> = true
 * IsNever<string> = false
 * ```
 */
export type IsNever<T> = [T] extends [never] ? true : false;

/**
 * Merges the unions of T.
 */
export type UnionsToIntersection<T extends Record<string, any>> = (
  T extends any ? (k: T) => void : never
) extends (k: infer R) => void
  ? R
  : never;
