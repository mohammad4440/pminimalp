"use strict";

import {
  createSelectorCreator,
  weakMapMemoize,
  lruMemoize,
  OverrideMemoizeOptions,
  UnknownMemoizer,
} from "reselect";
import { shallowCompare } from "../shallow";
import {
  CreateSelectorFunction,
  StateOrStore,
  UnwrapRefOrState,
} from "./createSelector.types";
import { prefixClass } from "@/UI/utils/generateUtilityClass";

/**
 * Reselect selector.
 *
 * WeakMap memoization:
 * memoize: `weakMapMemoize`,
 * argsMemoize: `lruMemoize`,
 *
 * EqualityCheck of argsMemoizeOptions has been set to `shallowCompare`.
 */
export const reselectCreateSelector = createSelectorCreator({
  memoize: weakMapMemoize,
  argsMemoize: lruMemoize,
  argsMemoizeOptions: {
    maxSize: 1,
    equalityCheck: shallowCompare,
  },
});

/* eslint-enable id-denylist */
export const createSelectorMemoizedWithOptions = (
  options?: OverrideMemoizeOptions<UnknownMemoizer>,
) =>
  ((...inputs: any[]) => {
    const cache = new WeakMap();

    let nextCacheId = 1;
    const combiner = inputs[inputs.length - 1];
    const nSelectors = inputs.length - 1 || 1;
    // (s1, s2, ..., sN, a1, a2, a3) => { ... }
    const argsLength = Math.max(combiner.length - nSelectors, 0);
    if (argsLength > 3) {
      throw new Error("`createSelector` Unsupported number of arguments");
    }

    const selector = (state: any, a1: any, a2: any, a3: any) => {
      const wrappedState = unwrapRefOrState(state);
      let cacheKey = wrappedState.__cacheKey__;

      if (!cacheKey) {
        if (Object.isFrozen(wrappedState)) {
          throw new Error(
            [
              `${prefixClass}: \`createSelector\` requires state.__cacheKey__ property.`,
              `The current state properties ${JSON.stringify(Object.keys(state).join(", "))} -- does not have __cacheKey__ property.`,
              "The current state has been frozen and the createSelector can't initialize __cacheKey__ property.",
            ].join("\n"),
          );
        }

        cacheKey = {
          id: nextCacheId,
        };

        wrappedState.__cacheKey__ = cacheKey;
        nextCacheId += 1;
      }
      let fn = cache.get(cacheKey);

      if (!fn) {
        const selectors =
          inputs.length === 1 ? [(x: any) => x, combiner] : inputs;

        let reselectArgs = inputs as any;
        const selectorArgs = [undefined, undefined, undefined];

        switch (argsLength) {
          case 0:
            break;
          case 1: {
            reselectArgs = [
              ...selectors.slice(0, -1),
              () => selectorArgs[0],
              combiner,
            ];
            break;
          }
          case 2: {
            reselectArgs = [
              ...selectors.slice(0, -1),
              () => selectorArgs[0],
              () => selectorArgs[1],
              combiner,
            ];
            break;
          }
          case 3: {
            reselectArgs = [
              ...selectors.slice(0, -1),
              () => selectorArgs[0],
              () => selectorArgs[1],
              () => selectorArgs[2],
              combiner,
            ];
            break;
          }
          default:
            throw new Error("`createSelector` Unsupported number of arguments");
        }
        if (options) {
          reselectArgs = [...reselectArgs, options];
        }

        fn = reselectCreateSelector(...reselectArgs);
        fn.selectorArgs = selectorArgs;
        cache.set(cacheKey, fn);
      }

      /* eslint-disable no-fallthrough */
      switch (argsLength) {
        case 3:
          fn.selectorArgs[2] = a3;
        case 2:
          fn.selectorArgs[1] = a2;
        case 1:
          fn.selectorArgs[0] = a1;
        case 0:
        default:
      }

      return fn(wrappedState, a1, a2, a3, fn);
    };

    return selector;
  }) as unknown as CreateSelectorFunction;

export const createSelectorMemoized = createSelectorMemoizedWithOptions();

export const createSelector = createSelectorMemoizedWithOptions();

/**
 * Used to create the root selector for a feature. It assumes that the state is already initialized.
 *
 * And auto unwraps the storeState, if it passed `apiRef`, `store` or directly `state`.
 *
 * @template RefOrState - Can be `apiRef`, `store` or `state`.
 */
export const createRootSelector = <
  RefOrState extends StateOrStore | React.RefObject<StateOrStore>,
  Result = unknown,
  Args = unknown,
>(
  fn: (state: UnwrapRefOrState<RefOrState>, args?: Args) => Result,
): ((refOrState: RefOrState, args?: Args) => Result) => {
  return (api, args) => fn(unwrapRefOrState(api), args);
};

function unwrapState(stateOrStore: StateOrStore) {
  if ("state" in stateOrStore) {
    return stateOrStore.state;
  } else if (
    "store" in stateOrStore &&
    typeof stateOrStore.store === "object" &&
    "subscribe" in stateOrStore.store
  ) {
    return unwrapState(stateOrStore.store);
  }

  return stateOrStore;
}
/**
 * Unwraps the storeState from `apiRef`, `store` or `state`.
 */
export function unwrapRefOrState(
  refOrState: StateOrStore | React.RefObject<StateOrStore>,
) {
  if ("current" in refOrState) {
    return unwrapState(refOrState.current);
  }
  return unwrapState(refOrState);
}
