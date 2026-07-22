"use client";

import * as React from "react";
import styled, {
  CSSInterpolation,
  StyledComponentProps,
} from "@/UI/styles/styled";
import {
  CreateSlotsAndSlotProps,
  memoTheme,
  OverridableStringUnion,
  SlotProps,
} from "@/UI/material/utils";
import {
  OverridableComponent,
  OverrideProps,
} from "@/UI/material/OverridableComponent";
import { labelRootStyles, labelIconStyles } from "../styles/Label";
import composeClasses from "@/UI/utils/composeClasses";
import {
  LabelComponentName,
  getLabelUtilityClass,
  LabelClasses,
  LabelClassKey,
} from "./labelClasses";
import capitalize from "@/UI/utils/capitalize";
import mergeClasses from "@/UI/utils/mergeClasses";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import useThemeProps from "@/UI/styles/useThemeProps";
import { ComponentColorKey, ComponentVariantKey } from "@/UI/styles/theme";

const LabelRoot = styled("span", {
  name: LabelComponentName,
  slot: "root",
  overridesResolver: (
    props: { ownerState: Required<LabelOwnerState> },
    styles: Record<LabelClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;

    return [
      styles.root,
      styles[`color${capitalize(ownerState.color)}` as LabelClassKey],
      styles[`variant${capitalize(ownerState.variant)}` as LabelClassKey],
      styles[`size${capitalize(ownerState.size)}` as LabelClassKey],
    ];
  },
  shouldForwardProp: (prop) => shouldForwardProp(prop),
})<Pick<LabelOwnProps, "size"> & { ownerState: LabelOwnerState }>(
  memoTheme(({ theme }) => labelRootStyles(theme)),
);

const LabelIcon = styled("div", {
  name: LabelComponentName,
  slot: "Icon",
  shouldForwardProp: (prop) =>
    shouldForwardProp<LabelSlotIconProps>(prop, ["position", "size"]),
  overridesResolver: (
    props: LabelProps & { ownerState: Required<LabelOwnerState> },
    styles: Record<LabelClassKey, CSSInterpolation>,
  ) => {
    const { ownerState } = props;

    return [
      styles.icon,
      styles[ownerState.startIcon ? "startIcon" : "endIcon"],
    ];
  },
})<{ position: "start" | "end" } & Pick<LabelOwnProps, "size">>(
  memoTheme(() => labelIconStyles()),
);

/**
 * Classes
 */
const useUtilityClasses = (ownerState: Required<LabelOwnerState>) => {
  const { variant, color, size, classes } = ownerState;

  const slots = {
    root: [
      "root",
      `variant${capitalize(variant)}`,
      `color${capitalize(color)}`,
      `size${capitalize(size)}`,
    ],
    icon: ["icon"],
    startIcon: ["startIcon"],
    endIcon: ["endIcon"],
  };

  return composeClasses(slots, getLabelUtilityClass, classes);
};

const Label: OverridableComponent<LabelTypeMap> = React.forwardRef(
  (inProps, ref) => {
    const props = useThemeProps({
      name: LabelComponentName,
      props: inProps,
    });

    const {
      component,
      variant = "soft",
      color = "standard",
      size = "medium",
      startIcon,
      endIcon,
      children,
      slots,
      slotProps,
      ...other
    } = props;

    const ownerState = {
      ...props,
      variant,
      color,
      size,
      classes: props?.classes,
    } as LabelOwnerState;

    const classes = useUtilityClasses(ownerState as Required<LabelOwnerState>);

    /**
     * slots and slotProps -------------
     */
    const [StartIcon, startIconProps] = useSlotAndSlotProps({
      slot: slots?.startIcon,
      slotProps: slotProps?.startIcon,
      elementType: LabelIcon,
      defaultProps: {
        position: "start",
        size,
        className: mergeClasses([classes.icon, classes.startIcon]),
      },
      ownerState,
    });

    const [EndIcon, endIconProps] = useSlotAndSlotProps({
      slot: slots?.endIcon,
      slotProps: slotProps?.endIcon,
      elementType: LabelIcon,
      defaultProps: {
        position: "end",
        size,
        className: mergeClasses([classes.icon, classes.endIcon]),
      },
      ownerState,
    });

    return (
      <LabelRoot
        {...other}
        ownerState={ownerState}
        className={mergeClasses([classes.root, props?.className])}
        size={size}
        as={component}
        ref={ref}
      >
        {startIcon && <StartIcon {...startIconProps}>{startIcon}</StartIcon>}
        {children}
        {endIcon && <EndIcon {...endIconProps}>{endIcon}</EndIcon>}
      </LabelRoot>
    );
  },
) as OverridableComponent<LabelTypeMap>;

export interface LabelPropsVariantOverrides {}
export interface LabelPropsColorOverrides {}
export interface LabelPropsSizeOverrides {}

export interface LabelSlots {
  /**
   * The component that renders the startIcon slot.
   * @default "div"
   */
  startIcon: React.ElementType;
  /**
   * The component that renders the endIcon slot.
   * @default "div"
   */
  endIcon: React.ElementType;
}

export interface LabelSlotIconProps extends Pick<LabelOwnProps, "size"> {
  /**
   * The position of icon.
   */
  position: "start" | "end";
}
export interface LabelSlotProps {
  /**
   * Props forwarded to end `startIcon` component. By default, the available props are based on the `startIcon` component.
   */
  startIcon: SlotProps<"div", LabelSlotIconProps, LabelOwnerState>;
  /**
   * Props forwarded to end `endIcon` component. By default, the available props are based on the `endIcon` component.
   */
  endIcon: SlotProps<"div", LabelSlotIconProps, LabelOwnerState>;
}

export type LabelSlotsAndSlotProps = CreateSlotsAndSlotProps<
  LabelSlots,
  LabelSlotProps
>;

export interface LabelOwnProps
  extends LabelSlotsAndSlotProps,
    Pick<StyledComponentProps, "sx"> {
  /**
   * Element placed before the children.
   */
  startIcon?: React.ReactNode;
  /**
   * Element placed after the children.
   */
  endIcon?: React.ReactNode;
  /**
   * The variant to use.
   * @default "soft"
   */
  variant?: OverridableStringUnion<
    ComponentVariantKey,
    LabelPropsVariantOverrides
  >;
  /**
   * The color of the component.
   * It supports both default and custom theme colors.
   * @default 'standard'
   */
  color?: OverridableStringUnion<ComponentColorKey, LabelPropsColorOverrides>;
  /**
   * The size of the component.
   * `small` is equivalent to the dense label styling.
   * @default 'medium'
   */
  size?: OverridableStringUnion<"medium" | "large", LabelPropsSizeOverrides>;
  /**
   * Override or extend the styles applied to the component.
   */
  classes?: Partial<LabelClasses>;
}

export interface LabelOwnerState extends LabelProps {}

export type LabelTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "span",
> = {
  props: AdditionalProps & LabelOwnProps;
  defaultComponent: RootComponent;
};

export type LabelProps<
  RootComponent extends React.ElementType = LabelTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<LabelTypeMap<AdditionalProps, RootComponent>, RootComponent>;

export default Label;
