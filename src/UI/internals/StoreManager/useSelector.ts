"use client";

import * as React from "react";
import StoreManager from "./StoreManager";
import { defaultCompare, shallowCompare } from "../shallow";
import useLazyRef from "@/UI/hooks/useLazyRef";
import useEnhancedEffect from "@mui/utils/useEnhancedEffect";

interface DefaultStore extends Pick<StoreManager<{}>, "state" | "subscribe"> {}

export type AnySelector = (state: any, a1: any, a2?: any, a3?: any) => any;
export type ExtractSelectorArgs<Selector extends AnySelector> =
  Selector extends (state: any, a1: infer Args, a2: any, a3: any) => any
    ? Args
    : never;

const EMPTY = [] as React.DependencyList;

const createRefs = (): {
  state: DefaultStore | null;
  equals: ((a: any, b: any) => boolean) | null;
  selector: AnySelector | null;
  args: any;
  storeState: DefaultStore["state"] | null;
  subscription?: () => void;
} => ({
  state: null,
  equals: null,
  selector: null,
  args: undefined,
  storeState: null,
});

/**
 * A highly performant hook to select and subscribe to a specific slice of an external store.
 *
 * This hook leverages `useSyncExternalStoreWithSelector` internally to:
 * - Subscribe to external store updates efficiently.
 * - Select only the part of the store state you need.
 * - Avoid unnecessary re-renders using a custom equality check.
 *
 * @param store - The external store instance.
 * @param selector - A function to select a specific slice of the store state. Receives the state and `args`.
 * @param args - Optional arguments passed to the selector.
 * @param equals - Optional equality function to prevent unnecessary re-renders. Defaults to `Object.is`.
 *
 * @returns The selected slice of the store state, memoized by `equals`.
 *
 * @example
 * // Example: selecting a user from a store
 * const userStore = new StoreManager({ id: 1, name: "John" );
 *
 * const selectedUser = useSelector(
 *   userStore,
 *   (state) => state.name,
 * );
 * console.log(selectedUser); // "John"
 *
 * @example
 * // Using selector arguments
 * const counterStore = new StoreManager({ count: 42, step: 2 });
 *
 * const stepCount = useSelector(
 *   counterStore,
 *   (state, factor: number) => state.count * factor,
 *   3, // factor argument
 * );
 * console.log(stepCount); // 126
 */
export const useSelector = <
  Store extends DefaultStore,
  Selector extends AnySelector,
>(
  store: Store,
  selector: Selector,
  args?: ExtractSelectorArgs<Selector>,
  equals: <U = ReturnType<Selector>>(a: U, b: U) => boolean = defaultCompare,
): ReturnType<Selector> => {
  const refs = useLazyRef(createRefs);
  const didInit = refs.current.selector !== null;

  const [state, setState] = React.useState(
    // We don't use an initialization function to avoid allocations
    didInit ? null : selector(store.state, args),
  );
  refs.current.state = state;

  if (!didInit) {
    refs.current.storeState = store.state;
  }
  refs.current.equals = equals;
  refs.current.selector = selector;
  const prevArgs = refs.current.args;

  refs.current.args = args;

  if (didInit && !shallowCompare(prevArgs, args)) {
    const newState = refs.current.selector(store.state, refs.current.args);

    if (!refs.current.equals(refs.current.state, newState)) {
      refs.current.state = newState;
      setState(newState);
    }
    refs.current.storeState = store.state;
  }

  const updateState = React.useCallback(
    () => {
      const storeState = store.state;

      if (refs.current.storeState !== storeState) {
        const newState = refs.current.selector!(store.state, refs.current.args);
        refs.current.storeState = storeState;

        if (!refs.current.equals!(refs.current.state, newState)) {
          refs.current.state = newState;
          setState(newState);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    EMPTY,
  );

  // Why subscribe in an effect instead of during render: a component can render without
  // ever mounting (e.g. when it suspends during hydration). If it subscribed during render,
  // it could receive a store update and call `setState` before being mounted (#17077).
  // Effects only run for mounted components, so subscribing here is safe.
  //
  // Using a layout effect because the store may already have changed
  // between render and mount (e.g. from a child's ref callback or layout effect).
  // `updateState()` picks up such changes, so the corrected value is shown right away instead of in a second frame.
  useEnhancedEffect(() => {
    updateState();
    return store.subscribe(updateState);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, EMPTY);
  return state;
};

/**
 * Works like useSelector.
 *
 * But use this for to use a single selector for multi args in one time.
 *
 * @param store - The external store instance.
 * @param selector - A function to select a specific slice of the store state. Receives the state and `args`.
 * @param args - arguments passed to the selector by array.
 * @param equals - Optional equality function to prevent unnecessary re-renders. Defaults to `shallowCompare`.
 * @returns The selected slice of the store state, in array.
 *
 * @example
 *
 * const store = useStore();
 *
 * const [user, pass] = useMultiArgsSelector(store, selectorLoginFormDataByKey, ["user", "pass"])
 *
 */
export const useMultiArgsSelector = <
  Store extends DefaultStore,
  Selector extends AnySelector,
>(
  store: Store,
  selector: Selector,
  args: ExtractSelectorArgs<Selector>[],
  equals: <U = ReturnType<Selector>>(a: U, b: U) => boolean = shallowCompare,
): ReturnType<Selector>[] => {
  return useSelector(
    store,
    (state) => {
      const result = [] as ReturnType<Selector>[];

      args.forEach((arg) => {
        result.push(selector(state, arg));
      });

      return result;
    },
    undefined,
    equals,
  );
};
