"use client";

import createComponentVariantStyles from "@/UI/styles/createComponentVariantStyles";
import { CSSProperties, Theme } from "../../theme";
import { varAlpha } from "../../colorManipulator";

export const buttonCssVars = {
  paddingY: "var(--padding-y)",
  paddingX: "var(--padding-x)",
};

export const buttonSizes: Record<
  "small" | "medium" | "large",
  Required<Pick<CSSProperties, "lineHeight" | "minHeight" | "padding">>
> = {
  small: {
    lineHeight: 1.69231,
    minHeight: 30,
    padding: `calc(${buttonCssVars.paddingY} - 4px) calc(${buttonCssVars.paddingX} - 6px)`,
  },
  medium: {
    lineHeight: 1.71429,
    minHeight: 36,
    padding: `${buttonCssVars.paddingY} calc(${buttonCssVars.paddingX})`,
  },
  large: {
    lineHeight: 1.73333,
    minHeight: 48,
    padding: `calc(2 * ${buttonCssVars.paddingY}) calc(2 * ${buttonCssVars.paddingX})`,
  },
};

export const buttonColorAndVariantStyles = createComponentVariantStyles({
  filled: {
    backgroundColorOnHover: "dark",
    useBoxShadowOnHover: true,
  },
  outlined: {
    useOutlinedBoxShadowOnHover: true,
  },
  soft: {
    backgroundColorOnHover: "soft",
  },
  waterSoft: {
    backgroundColorOnHover: "light",
  },
  inverted: {
    backgroundColorOnHover: "inverted",
  },
});

export function buttonDisabledVariants(
  theme: Theme,
  classes: { disabled: string },
  variantPropName: string = "variant",
  removeConditionalVariant: boolean = false,
) {
  const palette = (theme.vars || theme).palette;

  const defaultVariants = [
    {
      props: {
        [variantPropName]: "outlined",
        disabled: true,
      },
      style: {
        [`&.${classes.disabled}`]: {
          borderColor: varAlpha(palette.grey["400Channel"], 0.5),
          backgroundColor: "transparent",
          ...theme.applyStyles("dark", {
            borderColor: varAlpha(palette.grey["600Channel"], 0.4),
          }),
        },
      },
    },
    {
      props: {
        [variantPropName]: "text",
        disabled: true,
      },
      style: {
        [`&.${classes.disabled}`]: {
          backgroundColor: "transparent",
        },
      },
    },
  ];

  if (removeConditionalVariant) {
    return defaultVariants;
  }

  return [
    {
      props: (componentProps: { [variant: typeof variantPropName]: string }) =>
        componentProps?.[variantPropName] === "filled" ||
        componentProps?.[variantPropName] === "soft" ||
        componentProps?.[variantPropName] === "inverted",
      style: {
        [`&.${classes.disabled}`]: {
          color: palette.action.disabled,
          backgroundColor: palette.action.disabledBackground,
        },
      },
    },
    ...defaultVariants,
  ];
}
