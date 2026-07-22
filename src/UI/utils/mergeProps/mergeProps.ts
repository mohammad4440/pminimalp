"use strict";

import mergeClasses from "@/UI/utils/mergeClasses";
import combineSxProps, {
  CombineSxPropsParams,
} from "@/UI/utils/combineSxProps";
import resolveMaybeFn from "../resolveMaybeFn";
import { isPlainObject } from "../deepmerge";

export type ShouldForwardField<TObject extends Record<string, any>> = (
  key: keyof TObject,
  index: number,
  array: Array<keyof TObject>,
) => boolean;
/**
 * An object filter: returning true will be included in final output.
 * @param object - An object.
 * @param shouldForward - A function that only object returning true will be included in final output.
 * @returns An object of forwarded fields.
 */
export function shouldForwardField<TObject extends Record<string, any>>(
  object: TObject,
  shouldForward?: ShouldForwardField<TObject>,
): TObject {
  if (!object || !shouldForward) return object;

  const result = {} as TObject;
  Object.keys(object).forEach((key, i, arr) => {
    if (shouldForward(key, i, arr)) {
      result[key as keyof TObject] = object[key];
    }
  });

  return result;
}

function mergeSlotProps<SlotProps extends Record<string, any>>(
  prev: SlotProps,
  next: SlotProps,
  opts: MergePropsOptions<SlotProps>,
): MergeSlotProps<SlotProps> {
  const out: Record<string, any> = { ...prev };

  Object.keys(next).forEach((slotKey) => {
    const slotValue = next[slotKey];

    const prevSlot = out[slotKey] ?? {};
    const isFun =
      typeof slotValue === "function" || typeof prevSlot === "function";

    out[slotKey] = isFun
      ? (ownerState: any) =>
          mergeProps(
            [
              resolveMaybeFn(prevSlot, ownerState),
              resolveMaybeFn(slotValue, ownerState),
            ],
            opts,
          )
      : mergeProps([prevSlot, slotValue], opts);
  });

  return out as MergeSlotProps<SlotProps>;
}

/**
 * Deeply merges multiple props objects into a single props object.
 *
 * - This utility is designed for UI libraries and component authors that need to safely
 * - combine props from multiple sources (parent props, slot props, default props, etc.)
 * - without losing information or overwriting important fields.
 * 
 * Behavior highlights:
 * - ### Merge Behavior:
 * - - **className** → Concatenated with spaces (`"root main"`).
 * - - **objests** → Merged shallowly into a single object (e.g. `style`, `ownerState` etc).
 * - - **sx** → Combined into an array of style objects/functions for MUI compatibility.
 * - - **Event handlers** (e.g. `onClick`, `onChange`) → Combined into a single function that calls all handlers in order.
 * - - **slots** → Merged by key, preserving all defined slot components.
 * - - **slotProps / componentsProps** → Deeply merged. Supports function syntax if `forwardSlotPropsAsFunction` is enabled.
 *
 * @param propsArray - An array of props objects to merge. Later objects override earlier ones where applicable.
 * @param options - Optional configuration object to control merge behavior.
 * @returns A new merged props object containing all combined values.
 * 
 * @example
 * // Basic props merging
 * const mergedProps = mergeProps([
 *    {
 *      className: "root", // className merge
 *      sx: { backgroundColor: "green" }, // sx merge
 *      onClick: () => console.log("root click"), // event merge
 *    },
 *    {
 *      style: { color: "red" }, // style merge
 *      onClick: () => console.log("other click"), // event merge
 *      "aria-loading": true,
 *    },
 *    {
 *      className: "main", // className merge
 *      style: { zIndex: 1 }, // style merge
 *      sx: () => ({ border: 1 }), // sx merge
 *    },
 * ]);
 *
 * console.log(mergedProps);
 * Output: {
 *    aria-loading: true,
 *    className: "root main",
 *    onClick: (...args)=> {…},
 *    style: {color: 'red', zIndex: 1},
 *    sx: [{ backgroundColor: "green" }, () => ({ border: 1 })]
 * }
 *
 *
 * @example
 * // Advanced slots & slotProps merging
 *
 * const mergedProps = mergeProps([
 *      {
 *        slots: {
 *          root: "div",
 *        },
 *        slotProps: (ownerState) => ({
 *          root: { className: `root__class ${ownerState?.className}` },
 *          main: { sx: { border: 1 } },
 *        }),
 *      },
 *      {
 *        slots: {
 *          main: "span",
 *        },
 *        slotProps: {
 *          root: { className: "other__class" },
 *          main: { sx: () => ({ color: "red" }) },
 *        },
 *      },
 *    ], { forwardSlotPropsAsFunction: true });

 *    console.log(mergedProps);
 *    Output: {
 *       slotProps: (ownerState) => {…},
 *       slots: { root: "div", main: "span" }
 *    }

 *    // OR:

 *    console.log(mergedProps.slotProps({ className: "owner__class" }));
 *    Output: {
 *     root: {
 *       className: "root__class owner__class other__class"
 *     },
 *     main: {
 *       sx: [{ border: 1 }, () => ({ sx: { color: "red" } })]
 *     }
 *    }
*/
export default function mergeProps<Props extends Record<string, any>>(
  propsArray: (Props | null | undefined)[],
  options: MergePropsOptions<Props> = {},
): MergePropsReturnValue<Props> {
  const {
    disableMergingClassNames = false,
    disableMergingObjects = false,
    disableMergingSxProps = false,
    shouldDisableMergingEvent = () => false,
    disableMergingSlots = false,
    disableMergingSlotProps = false,
  } = options;

  const output: Record<string, any> = {};

  for (const props of propsArray) {
    if (!props) continue;

    for (const propKey of Object.keys(props)) {
      const prev = output[propKey];
      const propVal = props[propKey];

      // className
      if (propKey === "className" && !disableMergingClassNames) {
        output.className = mergeClasses([prev, propVal]);
        continue;
      }

      // sx (use combineSxProps helper)
      if (propKey === "sx" && !disableMergingSxProps) {
        output.sx = combineSxProps(
          prev as CombineSxPropsParams,
          propVal as CombineSxPropsParams,
        );
        continue;
      }

      // Event handlers: onX... where X is upper-case
      if (
        /^on[A-Z].*/.test(propKey) &&
        typeof propVal === "function" &&
        !shouldDisableMergingEvent(propKey as keyof Props)
      ) {
        const existingFn = prev;
        const nextFn = propVal;
        if (existingFn && typeof existingFn === "function") {
          output[propKey] = (...args: any[]) => {
            // Call previous then current (preserve order)
            try {
              existingFn(...args);
            } catch (e) {
              /* swallow to avoid blocking next handler */
            }
            return nextFn(...args);
          };
        } else {
          output[propKey] = nextFn;
        }
        continue;
      }

      // slots: shallow merge
      if (
        propKey === "slots" &&
        !disableMergingSlots &&
        typeof propVal === "object"
      ) {
        output.slots = { ...(prev ?? {}), ...(propVal ?? {}) };
        continue;
      }

      // slotProps or componentsProps
      if (
        (propKey === "slotProps" || propKey === "componentsProps") &&
        !disableMergingSlotProps &&
        typeof propVal === "object"
      ) {
        output[propKey] = mergeSlotProps(prev, propVal, options);
        continue;
      }

      if (isPlainObject(propKey) && !disableMergingObjects) {
        output[propKey] = { ...(prev ?? {}), ...(propVal ?? {}) };
        continue;
      }

      // default behavior: replace/assign
      output[propKey] = propVal;
    }
  }

  // If shouldForwardProp filter provided, filter final keys
  if (typeof options?.shouldForwardProp === "function")
    return shouldForwardField(
      output,
      options.shouldForwardProp as (p: string) => boolean,
    ) as MergePropsReturnValue<Props>;

  return output as MergePropsReturnValue<Props>;
}

export interface MergePropsOptions<Props extends Record<string, any> = {}> {
  disableMergingClassNames?: boolean;
  disableMergingObjects?: boolean;
  disableMergingSxProps?: boolean;
  /**
   * Return true to skip merging a specific event (e.g. "onClick")
   */
  shouldDisableMergingEvent?: (eventName: keyof Props) => boolean;
  disableMergingSlots?: boolean;
  disableMergingSlotProps?: boolean;
  /**
   * Optional filter: only props returning true will be included in final output.
   */
  shouldForwardProp?: (propName: keyof Props) => boolean;
}

/**
 * Result type of merge slotProps.
 */
export type MergeSlotProps<SlotProps extends Record<string, any>> = {
  [S in keyof SlotProps]: SlotProps[S] extends (...args: infer A) => infer R
    ? (...args: A) => R
    : SlotProps[S] extends Record<string, any>
      ? ((...args: any) => SlotProps[S]) & SlotProps[S]
      : SlotProps[S];
};

/**
 * Result type of mergeProps.
 */
export type MergePropsReturnValue<Props extends Record<string, any>> = Omit<
  Props,
  "slotProps"
> &
  (Props extends { slotProps: infer SlotProps extends Record<string, any> }
    ? {
        slotProps: MergeSlotProps<SlotProps>;
      }
    : {});
