import generateUtilityClass, {
  prefixClass,
} from "@/UI/utils/generateUtilityClass";
import generateUtilityClasses from "@/UI/utils/generateUtilityClasses";
import capitalize from "@/UI/utils/capitalize";
import {
  NavDensity,
  NavOrientation,
  NavigationBarOwnProps,
} from "./NavigationBar.types";

export interface NavClasses
  extends Record<`density${Capitalize<NavDensity>}`, string>,
    Record<`orientation${Capitalize<NavOrientation>}`, string>,
    Record<
      Extract<
        keyof NavigationBarOwnProps,
        "disableAutoOperationsOnMobileMode" | "hideSubHeader"
      >,
      string
    > {
  /**
   * Styles applied to the root element.
   */
  root: string;
  /**
   * Styles applied to the rootHorizontalContainer, if `orientation="horizontal"`..
   */
  rootHorizontalContainer: string;
  /**
   * Styles applied to the rootNav container.
   */
  rootNav: string;
  /**
   * Styles applied to the layout container.
   */
  layout: string;
  /**
   * Styles applied to the main element.
   */
  main: string;
  /**
   * Styles applied to the main container component, where children is rendered.
   */
  mainContainer: string;
  /**
   * Styles applied to the nav element.
   */
  treeViewNav: string;
  /**
   * Styles applied to the treeView component.
   */
  treeView: string;
  /**
   * Styles applied on both sections, `headerSection` & `footerSection`.
   */
  section: string;
  /**
   * Styles applied to the headerSection.
   */
  headerSection: string;
  /**
   * Styles applied to the footerSection.
   */
  footerSection: string;
  /**
   * Styles applied to the SwipeableDrawer component.
   */
  swipeableDrawer: string;
  /**
   * Styles applied to the toggleDensityButton component.
   */
  toggleDensityButton: string;
}

export type NavigationBarClassKey = keyof NavClasses;

export const NavComponentName = `${prefixClass}NavigationBar`;
export function getNavigationBarUtilityClass(slot: string): string {
  return generateUtilityClass(`${prefixClass}Nav`, slot);
}

export const navOrientation: ReadonlyArray<NavOrientation> = [
  "vertical",
  "horizontal",
];

export const navDensity: ReadonlyArray<NavDensity> = [
  "comfortable",
  "standard",
  "compact",
];

const navClasses: NavClasses = generateUtilityClasses<NavigationBarClassKey>(
  `${prefixClass}Nav`,
  [
    "root",
    "rootHorizontalContainer",
    "rootNav",
    "layout",
    "main",
    "mainContainer",
    "treeViewNav",
    "treeView",
    "section",
    "headerSection",
    "footerSection",
    "swipeableDrawer",
    "toggleDensityButton",
    "disableAutoOperationsOnMobileMode",
    "hideSubHeader",
    ...(navDensity.map(
      (density) => `density${capitalize(density)}`,
    ) as NavigationBarClassKey[]),
    ...(navOrientation.map(
      (orientation) => `orientation${capitalize(orientation)}`,
    ) as NavigationBarClassKey[]),
  ],
);

export default navClasses;
