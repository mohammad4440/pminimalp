import * as React from "react";

type ScrollElValue = {
  scrollWidth: number;
  scrollHeight: number;
};
type DOMRectValue = {
  top: number;
  right: number;
  bottom: number;
  left: number;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type UseClientRectReturn<T extends HTMLElement = HTMLElement> =
  DOMRectValue &
    ScrollElValue & {
      elementRef: React.RefObject<T>;
    };

/**
 * Custom hook to get the bounding client rect and scroll dimensions of a DOM element.
 *
 * @param {React.RefObject<T | null>} [inputRef] - Optional ref object to the target element.
 * @param {string} [eventType] - Optional event type to trigger updates (e.g., 'scroll', 'resize').
 * @returns {UseClientRectReturn<T>} - Object containing the bounding rect, scroll dimensions, and ref to the element.
 */
export default function useClientRect<T extends HTMLElement>(
  inputRef: React.RefObject<T | null>,
  eventType?: string
): UseClientRectReturn<T> {
  const initialRef = React.useRef(null);
  const elementRef = (inputRef || initialRef) as React.RefObject<T>;

  const [direction, setDirection] = React.useState<DOMRectValue>(
    {} as DOMRectValue
  );
  const [scroll, setScroll] = React.useState<ScrollElValue>(
    {} as ScrollElValue
  );

  const Effect = typeof window < "u" ? React.useLayoutEffect : React.useEffect;

  const handleScroll = React.useCallback(() => {
    if (elementRef.current) {
      let l = elementRef.current.getBoundingClientRect();
      setDirection(l);
      setScroll({
        scrollWidth: elementRef.current.scrollWidth,
        scrollHeight: elementRef.current.scrollHeight,
      });
    }
  }, [elementRef]);

  Effect(() => {
    handleScroll();
  }, [handleScroll]);

  React.useEffect(() => {
    let l = eventType || "resize";
    return (
      window.addEventListener(l, handleScroll),
      () => {
        window.removeEventListener(l, handleScroll);
      }
    );
  }, [eventType, handleScroll]);

  const output = React.useMemo(() => direction, [direction]);
  const scrollOutput = React.useMemo(() => scroll, [scroll]);

  return {
    elementRef,
    top: output?.top ?? 0,
    right: output?.right ?? 0,
    bottom: output?.bottom ?? 0,
    left: output?.left ?? 0,
    x: output?.x ?? 0,
    y: output?.y ?? 0,
    width: output?.width ?? 0,
    height: output?.height ?? 0,
    scrollWidth: scrollOutput?.scrollWidth ?? 0,
    scrollHeight: scrollOutput?.scrollHeight ?? 0,
  };
}
