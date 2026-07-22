import * as React from "react";

/**
 * Custom hook to determine if the code is running on the client side.
 *
 * @returns {boolean} - Returns true if the code is running on the client side, otherwise false.
 *
 * @example
 * const isClient = useIsClient();
 *
 * return (
 *   <div>
 *     <p>Is Client: {isClient.toString()}</p>
 *   </div>
 * );
 */
export default function useIsClient(): boolean {
  const [state, setState] = React.useState(!1);

  return (
    React.useEffect(() => {
      setState(!0);
    }, []),
    state
  );
}
