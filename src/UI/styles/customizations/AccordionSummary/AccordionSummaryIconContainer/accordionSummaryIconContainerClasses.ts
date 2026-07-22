import generateUtilityClass from "@/UI/utils/generateUtilityClass";
import generateUtilityClasses from "@/UI/utils/generateUtilityClasses";

export interface AccordionSummaryIconContainerClasses {
  container: string;
  plusIcon: string;
  minusIcon: string;
}

export type AccordionSummaryIconContainerClassKey =
  keyof AccordionSummaryIconContainerClasses;

export function getAccordionSummaryIconContainerUtilityClass(slot: string) {
  return generateUtilityClass("accordion__icon", slot);
}

export const accordionSummaryIconContainerClasses: AccordionSummaryIconContainerClasses =
  generateUtilityClasses<AccordionSummaryIconContainerClassKey>(
    "accordion__icon",
    ["container", "plusIcon", "minusIcon"],
  );
