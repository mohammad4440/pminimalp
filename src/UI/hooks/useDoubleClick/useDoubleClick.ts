import * as React from "react";

/**
 * Custom hook to handle single and double click events on an element.
 *
 * @param {UseDoubleClickProps} props - The properties for the hook.
 * @param {number} [props.timeout=250] - The timeout in milliseconds to differentiate between single and double clicks.
 * @param {function} [props.click] - The function to call on a single click.
 * @param {function} props.doubleClick - The function to call on a double click.
 *
 * @returns {UseDoubleClickReturn} - A function to handle the click events.
 *
 * @example
 * const handleClick = (event) => console.log('Single Click', event);
 * const handleDoubleClick = (event) => console.log('Double Click', event);
 * const handleEvent = useDoubleClick({ click: handleClick, doubleClick: handleDoubleClick });
 *
 * return <div onClick={handleEvent}>Click Me</div>;
 */
export default function useDoubleClick({
  click,
  doubleClick,
  timeout,
}: UseDoubleClickProps): UseDoubleClickReturnValue {
  const ref = React.useRef<NodeJS.Timeout | null>(null);

  const toggleRef = React.useCallback(() => {
    ref.current && (clearTimeout(ref.current), (ref.current = null));
  }, []);

  return React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      (toggleRef(),
        click &&
          event.detail === 1 &&
          (ref.current = setTimeout(() => {
            click(event);
          }, timeout)),
        event.detail % 2 === 0 && doubleClick(event));
    },
    [click, doubleClick, timeout, toggleRef]
  );
}

export type UseDoubleClickReturnValue = (
  event: React.MouseEvent<HTMLElement>
) => void;
export interface UseDoubleClickProps {
  timeout?: number;
  click?: (event: React.SyntheticEvent) => void;
  doubleClick: (event: React.SyntheticEvent) => void;
}
