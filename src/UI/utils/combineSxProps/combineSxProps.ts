"use strict";

import { StandardCSSProperties, SxProps } from "@/UI/styles/styled";
import { CSSProperties, Theme } from "@/UI/styles/theme";

export type CombineSxPropsParams =
  | SxProps<Theme>
  | ((theme: Theme) => CSSProperties)
  | ((theme: Theme) => StandardCSSProperties)
  | boolean
  | null
  | undefined;

/**
 *  Combines Multiple sx props.
 *
 * @param {CombineSxPropsParams} ...sxProps - Define all `sx` props.
 * @returns Combined sx props array.
 *
 * @example
 *
 * const buttonStyles = { color: "red", backgroundColor: "white" };
 * <Button sx={combineSxProps(buttonStyles, props.sx, other.sx)}>Submit</Button>
 *
 */
export default function combineSxProps(
  ...sxProps: CombineSxPropsParams[]
): SxProps<Theme> {
  const output: CombineSxPropsParams[] = [];

  for (const sx of sxProps) {
    if (sx !== undefined && sx !== null && typeof sx !== "boolean") {
      output.push(...(Array.isArray(sx) ? sx : [sx]));
    }
  }

  return output as SxProps<Theme>;
}
