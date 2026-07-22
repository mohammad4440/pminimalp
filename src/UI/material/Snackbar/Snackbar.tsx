"use client";

import * as React from "react";
import {
  toast,
  Toaster,
  ToasterProps,
  useSonner,
  Action,
  ExternalToast,
  ToastT,
  ToastToDismiss,
} from "sonner";
import {
  CheckCircle,
  Danger,
  DangerTriangle,
  InfoCircle,
} from "@/UI/icons/minimal";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import composeClasses from "@/UI/utils/composeClasses";
import snackbarClasses, {
  getSnackbarUtilityClass,
  SnackbarClasses,
  SnackbarClassKey,
  SnackbarComponentName,
} from "./snackbarClasses";
import {
  snackbarToastColors,
  snackbarRootStyles,
  snackbarToastElementStyles,
} from "../styles/Snackbar";
import mergeClasses from "@/UI/utils/mergeClasses";
import capitalize from "@/UI/utils/capitalize";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import useThemeProps from "@/UI/styles/useThemeProps";
import combineSxProps from "@/UI/utils/combineSxProps";

const SnackbarRoot = styled(Toaster, {
  name: SnackbarComponentName,
  slot: "root",
  shouldForwardProp: shouldForwardProp,
  overridesResolver: (
    _,
    styles: Record<SnackbarClassKey, CSSInterpolation>,
  ) => {
    const loaderPath = `& .${snackbarClasses.icon}:not(.${snackbarClasses.unset}) .${snackbarClasses.loader}`;
    return [
      styles.root,
      {
        [`& .${snackbarClasses.unset}`]: styles.unset,
        [`& .${snackbarClasses.toast}`]: styles.toast,
        [`& .${snackbarClasses.closeButton}`]: styles.closeButton,
        [`& .${snackbarClasses.cancelButton}`]: styles.cancelButton,
        [`& .${snackbarClasses.actionButton}`]: styles.actionButton,
        [`& .${snackbarClasses.icon}`]: styles.icon,
        [`& .${snackbarClasses.content}`]: styles.content,
        [`& .${snackbarClasses.title}`]: styles.title,
        [`& .${snackbarClasses.description}`]: styles.description,

        [loaderPath]: styles.loader,
        [`${loaderPath} .${snackbarClasses.loadingIcon}`]: styles.loadingIcon,
      },
      ...snackbarToastColors.map((color) => ({
        [`& .${snackbarClasses.toast}.${snackbarClasses[`toast${capitalize(color)}` as SnackbarClassKey]} .${snackbarClasses.icon}`]:
          styles[`toast${capitalize(color)}` as SnackbarClassKey],
      })),
    ];
  },
})(memoTheme(({ theme }) => snackbarRootStyles(theme))) as React.FC<
  SnackbarProps & { ownerState: SnackbarOwnerState }
>;

/**
 * Classes
 */
const useUtilityClasses = (
  classes: SnackbarProps["classes"],
): SnackbarClasses => {
  const slots: Record<SnackbarClassKey, string[]> = {
    root: ["root"],
    unset: ["unset"],
    toast: ["toast"],
    closeButton: ["closeButton"],
    cancelButton: ["cancelButton"],
    actionButton: ["actionButton"],
    icon: ["icon"],
    content: ["content"],
    title: ["title"],
    description: ["description"],
    loader: ["loader"],
    loadingIcon: ["loadingIcon"],
    toastSuccess: ["toastSuccess"],
    toastInfo: ["toastInfo"],
    toastWarning: ["toastWarning"],
    toastError: ["toastError"],
  };

  return composeClasses(slots, getSnackbarUtilityClass, classes);
};

const Snackbar = (inProps: SnackbarProps) => {
  const props = useThemeProps({
    name: SnackbarComponentName,
    props: inProps,
  });

  const { width = [300, 320], ...other } = props;
  const classes = useUtilityClasses(props?.classes);

  const ownerState = {
    ...props,
    width,
    classes,
  };

  return (
    <SnackbarRoot
      className={mergeClasses([classes.root, other?.className])}
      expand
      position="top-right"
      duration={4000}
      closeButton
      visibleToasts={4}
      gap={12}
      offset={16}
      mobileOffset={16}
      {...other}
      icons={{
        success: <CheckCircle />,
        info: <InfoCircle />,
        warning: <DangerTriangle />,
        error: <Danger />,
        loading: <span className={classes.loadingIcon}></span>,
        ...other?.icons,
      }}
      toastOptions={{
        unstyled: true,
        style: snackbarToastElementStyles(),
        ...other?.toastOptions,
        classNames: {
          ...classes,
          success: classes.toastSuccess,
          info: classes.toastInfo,
          warning: classes.toastWarning,
          error: classes.toastError,
          cancelButton: mergeClasses([
            classes.cancelButton,
            classes.actionButton,
          ]),
          ...other?.toastOptions?.classNames,
        },
      }}
      ownerState={ownerState}
      sx={combineSxProps(
        (theme) => ({
          "&[data-sonner-toaster]": {
            width: (Array.isArray(width) ? width[0] : width) ?? 300,
          },
          [theme.breakpoints.down("sm")]: {
            "&[data-sonner-toaster]": {
              width: (Array.isArray(width) ? width[1] : width) ?? 320,
            },
          },
        }),
        other?.sx,
      )}
    />
  );
};

export const snack = toast;
export function useSnackbar() {
  return useSonner();
}

export interface SnackbarAction extends Action {}
export interface SnackbarExternalToast extends ExternalToast {}
export interface SnackbarToastT extends ToastT {}
export interface SnackbarToastToDismiss extends ToastToDismiss {}

export interface SnackbarProps
  extends ToasterProps,
    StyledComponentProps<SnackbarClassKey> {
  /**
   * Defines the width of Snackbar.
   *
   * The width can be also be defines by responsive.
   *
   * @default [300, 320]
   *
   * // Array[0] In desktop width.
   * // Array[1] In mobile width.
   */
  width?: string | number | [string | number, string | number];
}

export interface SnackbarOwnerState extends SnackbarProps {}

export default Snackbar;
