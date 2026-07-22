"use strict";

import { Simplify } from "@/UI/material/utils";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import {
  current as immerCurrent,
  isDraft as immerIsDraft,
  isDraftable as immerIsDraftable,
  Immutable as ImmerImmutable,
  Draft as ImmerDraft,
  enableMapSet,
  enablePatches,
  PatchListener as ImmerPatchListener,
  Patch as ImmerPatch,
  produce,
} from "immer";
import { AnySelector, ExtractSelectorArgs, useSelector } from "./useSelector";

enablePatches();
enableMapSet();

export type Listener<State extends Record<string, any>> = (
  state: State,
) => void;
export type Subscribe<State extends Record<string, any>> = (
  fn: Listener<State>,
) => () => void;

export type StoreCacheKeyId = string | number;
export type StoreCacheKey = { id: StoreCacheKeyId };

/**
 * Simplifies storeState with `__cacheKey__` property.
 */
export type StoreState<State extends Record<string, any>> = Simplify<
  State & { __cacheKey__: StoreCacheKey }
>;

export type UpdateState<State extends Record<string, any>, Args = unknown> = (
  producer: (state: State) => void,
  updateStateArgs?: Args,
  listener?: PatchListener,
) => void;

export type PatchState<State extends Record<string, any>> = (
  patchObj: Partial<State>,
) => void;

type SetStateValue<TKey, State extends Record<string, any>> =
  TKey extends Array<infer Keys extends keyof State>
    ? { [K in Keys]: State[K] }
    : TKey extends keyof State
      ? State[TKey]
      : never;
export type SetStateFn<State extends Record<string, any>> = <
  TKey extends keyof State | Array<keyof State>,
>(
  key: TKey,
  value:
    | ((prevState: State) => SetStateValue<TKey, State> | void)
    | SetStateValue<TKey, State>,
) => void;

export interface StoreManagerOnUpdateParams<
  State extends Record<string, any>,
  UpdateStateArgs = unknown,
> {
  prevState: State;
  newState: State;
  /**
   * Immer Update Producer
   */
  producer: (state: State) => void;
  /**
   * Immer Update listener
   */
  listener?: PatchListener;
  updateTick: number;
  updateStateArgs?: UpdateStateArgs;
}

export interface StoreManagerOnStateChangeParams<
  State extends Record<string, any>,
  UpdateStateArgs = unknown,
> extends StoreManagerOnUpdateParams<State, UpdateStateArgs> {
  /**
   * Ignores the state from updating.
   *
   * The state will not be changed in the store.
   */
  ignoreSetState: () => true;
}

export interface StoreManagerOptions<
  State extends Record<string, any>,
  UpdateStateArgs = unknown,
> {
  /**
   * Defines the cacheKey property in the state.
   */
  __cacheKey__?: StoreCacheKey;
  /**
   * Method fires before the store.state is being changed.
   * @param params - immer params with `prevState`, `updatedState`, `ignoreSetState` and other .
   */
  onStateChange?: (
    params: StoreManagerOnStateChangeParams<State, UpdateStateArgs>,
  ) => void;
  /**
   * Method fires after store.update state has been updated.
   * @param params - immer params with `prevState`, `updatedState`.
   */
  onUpdate?: (
    params: StoreManagerOnUpdateParams<State, UpdateStateArgs>,
  ) => void;
  onPatch?: (state: State, patchObj: Partial<State>) => void;
}

class StoreManager<
  State extends Record<string, any>,
  UpdateStateArgs = unknown,
> {
  /**
   * The current state of store.
   */
  state: State;
  private listeners: Set<Listener<StoreState<State>>>;
  private updateTick;

  /** Subscribe to state changes */
  subscribe: Subscribe<StoreState<State>>;
  /**
   * Returns the current state snapshot. Meant for usage with `useSyncExternalStore`.
   * If you want to access the state, use the `state` property instead.
   */
  getSnapshot: () => StoreState<State>;
  /**
   * Update state easily using mutable-style syntax
   *
   * @example
   * store.update((state) => { state.tasks = newArr })
   */
  update: UpdateState<State, UpdateStateArgs>;
  /**
   * Set the state value (replace or mutable-style) syntax
   */
  set: SetStateFn<State>;
  /**
   * Create a state setter function for inside state objects.
   * @example
   *
   * const setLoginState = Store.createStateSetter("login")
   * /// now the setLoginState become a setter function.
   */
  createStateSetter: <K extends keyof State>(
    stateKey: K,
  ) => SetStateFn<State[K]>;
  use: <Selector extends AnySelector>(
    selector: Selector,
    args?: ExtractSelectorArgs<Selector>,
    equals?: <U = ReturnType<Selector>>(a: U, b: U) => boolean,
  ) => ReturnType<Selector>;

  /** Factory method */
  static create<State extends Record<string, any>, UpdateStateArgs = unknown>(
    value: State,
    options?: StoreManagerOptions<StoreState<State>, UpdateStateArgs>,
  ) {
    return new this(value, options);
  }

  constructor(
    initialState: State,
    options: StoreManagerOptions<StoreState<State>, UpdateStateArgs> = {},
  ) {
    this.state = {
      ...initialState,
      __cacheKey__: Object.freeze(options.__cacheKey__ ?? {}),
    } as StoreState<State>;
    this.listeners = new Set();
    this.updateTick = 0;

    this.subscribe = (fn) => {
      this.listeners.add(fn);
      return () => {
        this.listeners.delete(fn);
      };
    };
    this.getSnapshot = () => {
      return this.state as StoreState<State>;
    };

    this.update = (producer, updateStateArgs, listener) => {
      const newState = produce(
        this.state,
        producer,
        listener,
      ) as StoreState<State>;

      if (!Object.is(newState, this.state)) {
        let ignoreSetState = false;

        const params = {
          prevState: this.state,
          newState,
          producer,
          listener,
          updateStateArgs,
          updateTick: this.updateTick,
        } as unknown as StoreManagerOnUpdateParams<
          StoreState<State>,
          UpdateStateArgs
        >;

        options.onStateChange?.({
          ...params,
          ignoreSetState: () => {
            ignoreSetState = true;
            return ignoreSetState;
          },
        });

        if (ignoreSetState) {
          return;
        }

        this.state = newState;
        this.updateTick += 1;
        options.onUpdate?.(params);

        const tick = this.updateTick;
        const it = this.listeners.values();
        let result;

        while (((result = it.next()), !result.done)) {
          if (tick !== this.updateTick) {
            // If the tick has changed, a recursive `setState` call has been made,
            // and it has already notified all listeners.
            return;
          }

          const listener = result.value;
          listener(newState);
        }
      }
    };

    this.set = (key, value) => {
      this.update((state) => {
        if (Array.isArray(key)) {
          key.forEach((k) => {
            const updatedValue = resolveMaybeFn(value, state);
            if (updatedValue !== undefined) {
              (state as any)[k] = updatedValue[k];
            }
          });
        } else {
          const updatedValue = resolveMaybeFn(value, state);
          if (updatedValue !== undefined) {
            (state as any)[key] = updatedValue;
          }
        }
      });
    };
    this.createStateSetter = (stateKey) => {
      return (key, value) => {
        this.update((state) => {
          if (Array.isArray(key)) {
            key.forEach((k) => {
              const updatedValue = resolveMaybeFn(value, state[stateKey]);

              if (updatedValue !== undefined) {
                (state as any)[stateKey][k] = updatedValue[k];
              }
            });
          } else {
            const updatedValue = resolveMaybeFn(value, state[stateKey]);

            if (updatedValue !== undefined) {
              (state as any)[stateKey][key] = updatedValue;
            }
          }
        });
      };
    };
    this.use = (selector, args, equals) => {
      return useSelector(this, selector, args, equals);
    };
  }
}

/** Convert a readonly type into a mutable type, if possible */
export type Draft<T> = ImmerDraft<T>;

/** Convert a mutable type into a readonly type */
export type Immutable<T> = ImmerImmutable<T>;

export type Patch = ImmerPatch;
export type PatchListener = ImmerPatchListener;

/** Takes a snapshot of the current state of a draft and finalizes it (but without freezing). This is a great utility to print the current state during debugging (no Proxies in the way). The output of current can also be safely leaked outside the producer. */
export const current = immerCurrent;
/** Returns true if the given value is an Immer draft */
export const isDraft = immerIsDraft;
/** Returns true if the given value can be drafted by Immer */
export const isDraftable = immerIsDraftable;

export default StoreManager;
