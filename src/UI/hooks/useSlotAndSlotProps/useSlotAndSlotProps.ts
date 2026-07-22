"use client";

import * as React from "react";
import mergeProps, { MergePropsOptions } from "../../utils/mergeProps";
import appendOwnerState from "@/UI/utils/appendOwnerState";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";

/**
 * A custom hook that merges `defaultProps`, `additionalProps`, and `slotProps`
 * into a single props object and resolves the appropriate component to render.
 *
 * This hook is designed for component libraries that implement a slot-based API
 * (similar to MUI), where you can override the rendered element or component slot
 * while preserving a consistent set of merged props.
 *
 * ### Merge Order
 * The final props object is created in the following order:
 *
 * 1. `defaultProps` – base props defined by the component.
 * 2. `additionalProps` – props provided at runtime (e.g. by parent components).
 * 3. `slotProps` – props defined for a specific slot (highest priority).
 *
 * ### Special Merging Behavior
 * The hook uses `mergeProps()` internally, which deeply merges:
 * - `className` → concatenates class names
 * - `objects` → Merged shallowly into a single object (e.g. `style`, `ownerState` etc)
 * - `sx` → combines sx arrays/functions
 * - Event handlers → composes them without overriding previous handlers
 * - `slots` and `slotProps` → merges deeply (with optional function forwarding)
 *
 * @param params - Parameters used to resolve the component and merged props.
 * @param options - Options to control the merge behavior (see `mergeProps`).
 *
 * @returns A tuple containing:
 *  - The resolved component or element type.
 *  - The fully merged props object.
 *
 * @example
 * ```tsx
 * const [Root, rootProps] = useSlotAndSlotProps({
 *   slot: slots?.root,
 *   slotProps: slotProps?.root,
 *   elementType: "div",
 *   defaultProps: { className: "root" },
 *   additionalProps: { onClick: () => console.log("clicked") },
 * });
 *
 * return <Root {...rootProps}>Hello</Root>;
 * ```
 */
export default function useSlotAndSlotProps<
  ElementType extends React.ElementType,
  SlotProps extends SlotPropsType,
  AdditionalProps extends Partial<React.ComponentPropsWithRef<ElementType>>,
  OwnerState extends {} | null = null,
>(
  params: UseSlotAndSlotPropsParams<
    ElementType,
    SlotProps,
    AdditionalProps,
    OwnerState
  >,
  options?: MergePropsOptions,
): [
  ElementType,
  (React.ComponentPropsWithRef<ElementType> &
    AdditionalProps &
    ExtractSlotProps<SlotProps>) &
    (OwnerState extends null
      ? {}
      : {
          ownerState: OwnerState;
        }),
] {
  const {
    slot,
    elementType,
    defaultProps = {},
    additionalProps = {},
    slotProps,
    ownerState,
    slotPropsResolverFnParams = [],
  } = params;

  const Component = (slot ?? elementType) as ElementType;
  const resolvedSlotProps = resolveMaybeFn(
    slotProps,
    ...((ownerState ? [ownerState] : slotPropsResolverFnParams) as any[]),
  ) as React.ComponentProps<ElementType>;

  const mergedProps = mergeProps<{}>(
    [
      defaultProps,
      additionalProps,
      slotProps && {
        ...resolvedSlotProps,
        ...(resolvedSlotProps?.component && {
          as: resolvedSlotProps.component,
        }),
      },
    ],
    { shouldDisableMergingEvent: () => true, ...options },
  ) as React.ComponentPropsWithRef<ElementType>;

  if (ownerState) {
    return [Component, appendOwnerState(Component, mergedProps, ownerState)];
  }

  return [Component, mergedProps];
}

type CommonSlotProps = {
  component?: React.ElementType;
  ref?: React.Ref<any>;
};

type SlotPropsType = CommonSlotProps | ((...args: any) => CommonSlotProps);

type ExtractOwnerState<
  SlotProps extends SlotPropsType,
  OwnerState extends {} | null,
> = SlotProps extends (ownerState: infer OW) => CommonSlotProps
  ? OW
  : OwnerState;

type ExtractResolverFnParams<SlotProps extends SlotPropsType> =
  SlotProps extends (...params: infer Params) => CommonSlotProps
    ? Params
    : never;

type ExtractSlotProps<SlotProps extends SlotPropsType> = SlotProps extends (
  ...args: any
) => infer P
  ? P
  : {};

export interface UseSlotAndSlotPropsParams<
  ElementType extends React.ElementType,
  SlotProps extends SlotPropsType,
  AdditionalProps extends Partial<
    React.ComponentPropsWithRef<ElementType>
  > = {},
  OwnerState extends {} | null = null,
> {
  /** The component slot to render. If undefined, `elementType` will be used. */
  slot?: React.ElementType;
  /**
   * Props specific to the slot, with the highest priority.
   * If a `component` prop is present, it will be forwarded as `as`.
   */
  slotProps?: SlotProps;
  /** The fallback element type if `slot` is not provided. */
  elementType: ElementType;
  /** The base props for the component (lowest priority). */
  defaultProps?: React.ComponentPropsWithRef<ElementType>;
  /** Additional props merged after `defaultProps`. */
  additionalProps?: AdditionalProps;
  /**
   * The component's ownerState
   */
  ownerState?: ExtractOwnerState<SlotProps, OwnerState>;
  /**
   * The slotProps resolver params, if the slotProps has multiple fn params.
   *
   * Note: These params will forward to the slotProps.
   * @example
   * slotProps: {
   *    root: (ownerState, data, ...) => {}
   * }
   */
  slotPropsResolverFnParams?: ExtractResolverFnParams<SlotProps>;
}
