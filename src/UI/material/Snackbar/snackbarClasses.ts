import generateUtilityClass, {
  prefixClass,
} from "@/UI/utils/generateUtilityClass";
import generateUtilityClasses from "@/UI/utils/generateUtilityClasses";

export interface SnackbarClasses {
  /**
   * Styles applied to the root `ol` element.
   */
  root: string;
  unset: string;
  /**
   * Styles applied to the toast `li` element.
   */
  toast: string;
  /**
   * Styles applied to the `close` button element.
   */
  closeButton: string;
  /**
   * Styles applied to the `cancel` button.
   */
  cancelButton: string;
  /**
   * Styles applied to the `action` button.
   */
  actionButton: string;
  /**
   * Styles applied to the `icon` element.
   */
  icon: string;
  /**
   * Styles applied to the `content` element.
   */
  content: string;
  /**
   * Styles applied to the `title` element.
   */
  title: string;
  /**
   * Styles applied to the `description` element.
   */
  description: string;
  /**
   * Styles applied to the `loader` element inside icon.
   */
  loader: string;
  /**
   * Styles applied to the `loading` icon element inside loader.
   */
  loadingIcon: string;
  /**
   * Styles applied to the `success` toast element.
   */
  toastSuccess: string;
  /**
   * Styles applied to the `info` toast element.
   */
  toastInfo: string;
  /**
   * Styles applied to the `warning` toast element.
   */
  toastWarning: string;
  /**
   * Styles applied to the `error` toast element.
   */
  toastError: string;
}

export type SnackbarClassKey = keyof SnackbarClasses;
export const SnackbarComponentName = `${prefixClass}Snackbar`;

export function getSnackbarUtilityClass(slot: string) {
  return generateUtilityClass(SnackbarComponentName, slot);
}

const snackbarClasses: SnackbarClasses =
  generateUtilityClasses<SnackbarClassKey>(SnackbarComponentName, [
    "root",
    "unset",
    "toast",
    "closeButton",
    "cancelButton",
    "actionButton",
    "icon",
    "content",
    "title",
    "description",
    "loader",
    "loadingIcon",
    "toastSuccess",
    "toastInfo",
    "toastWarning",
    "toastError",
  ]);

export default snackbarClasses;
