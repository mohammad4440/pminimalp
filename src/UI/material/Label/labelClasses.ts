import generateUtilityClass, {
  prefixClass,
} from "@/UI/utils/generateUtilityClass";
import generateUtilityClasses from "@/UI/utils/generateUtilityClasses";
import capitalize from "@/UI/utils/capitalize";
import {
  ComponentColorKey,
  ComponentVariantKey,
  componentColors,
  componentVariants,
} from "@/UI/styles/theme";

export interface LabelClasses
  extends Record<`color${Capitalize<ComponentColorKey>}`, string>,
    Record<`variant${Capitalize<ComponentVariantKey>}`, string>,
    Record<`size${Capitalize<"medium" | "large">}`, "string"> {
  /**
   * Styles applied to the `root` element.
   */
  root: string;
  /**
   * Styles applied on both icons, `startIcon` and `endIcon`.
   */
  icon: string;
  /**
   * Styles applied to the `startIcon` element.
   */
  startIcon: string;
  /**
   * Styles applied to the `endIcon` element.
   */
  endIcon: string;
}

export type LabelClassKey = keyof LabelClasses;

export const LabelComponentName = `${prefixClass}Label`;
export function getLabelUtilityClass(slot: string) {
  return generateUtilityClass(LabelComponentName, slot);
}

const labelClasses: LabelClasses = generateUtilityClasses<LabelClassKey>(
  LabelComponentName,
  [
    "root",
    "icon",
    "startIcon",
    "endIcon",
    "sizeMedium",
    "sizeLarge",
    ...(componentColors.map(
      (color) => `color${capitalize(color)}`
    ) as LabelClassKey[]),
    ...(componentVariants.map(
      (variant) => `variant${capitalize(variant)}`
    ) as LabelClassKey[]),
  ]
) as LabelClasses;

export default labelClasses;
