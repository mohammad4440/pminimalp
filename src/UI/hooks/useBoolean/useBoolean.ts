import * as React from "react";

export interface UseBooleanReturnValue {
  value: boolean;
  onTrue: () => void;
  onFalse: () => void;
  onToggle: () => void;
  setValue: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * Custom hook to manage a boolean state with utility functions to set it to true, false, or toggle its value.
 *
 * @param {boolean} [defaultValue=false] - The initial value of the boolean state.
 *
 * @example
 * const { value, onTrue, onFalse, onToggle } = useBoolean(false);
 *
 * return (
 *   <div>
 *     <p>Value: {value.toString()}</p>
 *     <button onClick={onTrue}>Set True</button>
 *     <button onClick={onFalse}>Set False</button>
 *     <button onClick={onToggle}>Toggle</button>
 *   </div>
 * );
 */
export default function useBoolean(
  defaultValue: boolean = false,
): UseBooleanReturnValue {
  const [value, setValue] = React.useState(defaultValue);

  const onTrue = React.useCallback(() => {
    setValue(!0);
  }, []);

  const onFalse = React.useCallback(() => {
    setValue(!1);
  }, []);

  const onToggle = React.useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  return { value, onTrue, onFalse, onToggle, setValue };
}
