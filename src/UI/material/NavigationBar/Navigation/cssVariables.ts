"use client";

import * as React from "react";
import useTheme from "@/UI/styles/useTheme";
import { NavigationBarProps } from "./NavigationBar.types";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { CSSObject } from "@emotion/react";
import { varAlpha } from "@/UI/styles/colorManipulator";

const prefix = "nav";
const keys = {
  layout: {
    bg: `--${prefix}-layout-bg`,
    border: {
      color: `--${prefix}-layout-border-color`,
    },
    zIndex: `--${prefix}-layout-zIndex`,
    mobile: {
      width: `--${prefix}-layout-mobile-width`,
    },
    vertical: {
      width: {
        compact: `--${prefix}-layout-vertical-width-compact`,
        standard: `--${prefix}-layout-vertical-width-standard`,
        comfortable: `--${prefix}-layout-vertical-width-comfortable`,
      },
    },
    horizontal: {
      height: {
        compact: `--${prefix}-layout-vertical-height-compact`,
        standard: `--${prefix}-layout-vertical-height-standard`,
        comfortable: `--${prefix}-layout-vertical-height-comfortable`,
      },
    },
    transition: {
      duration: `--${prefix}-layout-transition-duration`,
      easing: `--${prefix}-layout-transition-easing`,
    },
  },
  item: {
    gap: `--${prefix}-item-gap`,
    radius: `--${prefix}-item-radius`,
    spacing: `--${prefix}-item-spacing`,
    pt: `--${prefix}-item-pt`,
    pr: `--${prefix}-item-pr`,
    pb: `--${prefix}-item-pb`,
    pl: `--${prefix}-item-pl`,
    root: {
      height: `--${prefix}-item-root-height`,
    },
    sub: {
      height: `--${prefix}-item-sub-height`,
    },
    icon: {
      size: `--${prefix}-item-icon-size`,
    },
    bullet: {
      size: `--${prefix}-item-bullet-size`,
      color: `--${prefix}-item-bullet-color`,
    },
  },
} as const;
const values = wrap(keys);

/**
 * NavigationBar component css variables.
 */
export const navVars = { keys, ...values };

function wrap<T extends Record<string, any>>(input: T): T {
  if (typeof input === "string") {
    return `var(${input})` as unknown as T;
  }

  const result = {} as Record<string, any>;
  for (const key in input) {
    if (Object.hasOwn(input, key)) {
      result[key] = wrap(input[key]);
    }
  }
  return result as T;
}

export type NavCSSVariablesInterface = {
  [E in Wrap<typeof keys>]-?: string | number;
};

type Wrap<TValue extends string | Record<string, any>> = TValue extends object
  ? {
      [K in keyof TValue]-?: K extends string
        ? TValue[K] extends infer Value
          ? Value extends object
            ? Wrap<Value>
            : Value
          : never
        : never;
    }[keyof TValue]
  : string;

/**
 * Formats the css variables for NavigationBar.
 */
export function useNavCSSVariables(
  externalCssVariables: NavigationBarProps["cssVariables"] = {},
): Record<"light" | "dark", NavCSSVariablesInterface> & {
  css: CSSObject;
} {
  const theme = useTheme();

  return React.useMemo(() => {
    const resolvedVariables = resolveMaybeFn(externalCssVariables, theme);
    const palette = (theme.vars || theme).palette;
    const k = navVars.keys;

    const variables = {
      light: {
        /** layout */
        [k.layout.bg]: palette.background.default,
        [k.layout.border.color]: varAlpha(palette.grey["500Channel"], "12%"),
        [k.layout.zIndex]: "1201px",
        [k.layout.mobile.width]: "288px",
        /** layout vertical width */
        [k.layout.vertical.width.compact]: "88px",
        [k.layout.vertical.width.standard]: "240px",
        [k.layout.vertical.width.comfortable]: "300px",
        /** layout horizontal height */
        [k.layout.horizontal.height.compact]: "50px",
        [k.layout.horizontal.height.standard]: "58px",
        [k.layout.horizontal.height.comfortable]: "64px",
        /** layout transitions */
        [k.layout.transition.duration]: "120ms",
        [k.layout.transition.easing]: "linear",
        /** item */
        [k.item.gap]: "4px",
        [k.item.radius]: "8px",
        [k.item.spacing]: "8px",
        [k.item.pt]: "4px",
        [k.item.pr]: "8px",
        [k.item.pb]: "4px",
        [k.item.pl]: "12px",
        [k.item.root.height]: "44px",
        [k.item.sub.height]: "36px",
        /** icon */
        [k.item.icon.size]: "24px",
        /** bullet */
        [k.item.bullet.size]: "12px",
        [k.item.bullet.color]: "rgb(237, 239, 242)",
        ...resolvedVariables.light,
      },
      dark: {
        [k.layout.bg]: varAlpha(palette.background.defaultChannel, "96%"),
        [k.item.bullet.color]: "rgb(40, 47, 55)",
        ...resolvedVariables.dark,
      },
    };

    const applyStyles = Object.keys(theme.applyStyles("dark", {}))[0];
    const colorSchemeDark = applyStyles.split("(")[1].split(")").slice(-2)[0];

    return {
      ...variables,
      css: {
        "&:root": variables.light,
        [colorSchemeDark]: variables.dark,
      },
    } as Record<"light" | "dark", NavCSSVariablesInterface> & {
      css: CSSObject;
    };
  }, [theme, externalCssVariables]);
}
