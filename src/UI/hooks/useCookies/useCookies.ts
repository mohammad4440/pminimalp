import * as React from "react";
import {
  CookieOptions,
  getCookie,
  removeCookie,
  setCookie,
} from "@/UI/utils/cookies";

/**
 * Custom hook to manage state with cookies.
 *
 * @template T
 * @param {string} key - The key for the cookie.
 * @param {T} initialState - The initial state value.
 * @param {UseCookiesOptions} [options] - Optional settings.
 *
 * @returns {UseCookiesReturn<T>} - An object containing:
 * - `state`: The current state.
 * - `resetState`: A function to reset the state to the initial value and remove the cookie.
 * - `setState`: A function to update the state and save it to the cookie.
 * - `setField`: A function to update a specific field in the state and save it to the cookie.
 *
 * @example
 * const { state, setState, setField, resetState } = useCookies('user', { name: '', age: 0 });
 *
 * return (
 *   <div>
 *     <p>Name: {state.name}</p>
 *     <p>Age: {state.age}</p>
 *     <button onClick={() => setField('name', 'John')}>Set Name</button>
 *     <button onClick={resetState}>Reset</button>
 *   </div>
 * );
 */
export default function useCookies<T>(
  key: string,
  initialState?: T,
  options?: UseCookiesOptions
): UseCookiesReturn<T> {
  const { initializeWithValue = !0, ...other } = options ?? {};
  const resolvedInitialState = initialState && typeof initialState == "object";

  const [state, setState] = React.useState<T | Partial<T>>(
    initialState as T | Partial<T>
  );

  React.useEffect(() => {
    const cookie = getCookie(key);

    cookie
      ? setState(
          resolvedInitialState ? (prev) => ({ ...prev, ...cookie }) : cookie
        )
      : initialState &&
        initializeWithValue &&
        setCookie(key, initialState, other);
  }, []);

  const handleState: UseCookiesReturn<T>["setState"] = React.useCallback(
    (updateState) => {
      if (resolvedInitialState)
        setState((prev) => {
          const data = { ...prev, ...updateState };
          return (setCookie(key, data, other), data);
        });
      else {
        setCookie(key, updateState, other);
        setState(updateState);
      }
    },
    [other, resolvedInitialState, key]
  );

  const setField: UseCookiesReturn<T>["setField"] = React.useCallback(
    (name, updateValue) => {
      if (resolvedInitialState)
        handleState({ [name]: updateValue } as T | Partial<T>);
    },
    [resolvedInitialState, handleState]
  );

  const resetState: UseCookiesReturn<T>["resetState"] = React.useCallback(
    (defaultState) => {
      setState((defaultState ?? initialState) as T | Partial<T>);
      removeCookie(key);
    },
    [initialState, key]
  );

  return React.useMemo(
    () => ({ state, setState: handleState, setField, resetState }),
    [resetState, setField, handleState, state]
  ) as UseCookiesReturn<T>;
}

export type UseCookiesOptions = CookieOptions & {
  initializeWithValue?: boolean;
};
export type UseCookiesReturn<T> = {
  state: T;
  resetState: (defaultState?: T) => void;
  setState: (updateState: T | Partial<T>) => void;
  setField: (name: keyof T, updateValue: T[keyof T]) => void;
};
