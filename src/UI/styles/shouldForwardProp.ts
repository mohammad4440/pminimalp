"use strick";

/**
 * Use to define the shouldForwardProp props for custom styled component.
 *
 * @param prop - The prop value.
 * @returns boolean
 */
export default function shouldForwardProp<TProps extends Record<string, any>>(
  prop: PropertyKey,
  keys?: Array<keyof TProps>,
): boolean {
  const defaultConditions =
    prop !== "ownerState" &&
    prop !== "theme" &&
    prop !== "sx" &&
    prop !== "as" &&
    prop !== "classes";

  if (keys) {
    let customConditions = true;

    keys.forEach((k) => {
      customConditions = customConditions && prop !== k;
    });

    return defaultConditions && customConditions;
  }

  return defaultConditions;
}
