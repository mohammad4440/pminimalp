"use strict";

import * as React from "react";
import SvgIcon, { SvgIconProps, SvgIconTypeMap } from "@mui/material/SvgIcon";
import { PaletteMinimalColorExtend } from "@/UI/styles/theme";
import { OverridableComponent } from "@/UI/material/OverridableComponent";
import useTheme from "@/UI/styles/useTheme";
import {
  ColorChannel,
  createPaletteChannel,
} from "@/UI/styles/colorManipulator";
import resolveMaybeFn from "../resolveMaybeFn";
import mergeProps from "../mergeProps";

type SvgIconColorExtendsType = Partial<
  Record<PaletteMinimalColorExtend, string>
>;

/**
 * Creates MUI SvgIcon with custom `colorExtends` prop.
 *
 * @param genSvgIcon - The function use create the svg icon with colorExtends.
 * @param displayName - The display Name of svg.
 * @param componentProps - Optional component svg props.
 * @returns SvgIcon Component
 *
 * This utility use for large logos and icons that need multiple svg colorExtends
 * @example
 *
 * ```tsx
 * export default createSvgIconWithColorExtendsProp((colors) => (
 *    <svg {...}>
 *      <defs {...}>
 *        <stop stopColor={colors.light} />
          <stop offset="1" stopColor={colors.main} />
 *      </defs>
 *    </svg>
 * ))
 * ``
 */
export function createSvgIconWithColorExtendsProp(
  genSvgIcon: (colorExtends: SvgIconColorExtendsType) => React.ReactNode,
  displayName: string,
  componentProps?: SvgIconProps,
): OverridableComponent<
  SvgIconTypeMap<
    {
      /**
       * Use to Override the colors of svg icon.
       */
      colorExtends?: SvgIconColorExtendsType;
    },
    "svg"
  >
> {
  function Component(
    props: SvgIconProps & { colorExtends?: SvgIconColorExtendsType },
    ref: SvgIconProps["ref"],
  ) {
    const themePalette = useTheme().vars.palette;

    const greyColorExtends: SvgIconColorExtendsType = {
      contrastText: themePalette.grey[50],
      lighter: themePalette.grey[300],
      light: themePalette.grey[400],
      main: themePalette.grey[500],
      dark: themePalette.grey[600],
      darker: themePalette.grey[700],
    };
    const colorExtends =
      props?.color === undefined ||
      props?.color === "default" ||
      props?.color === "standard" ||
      props?.color === "inherit"
        ? greyColorExtends
        : themePalette[props.color as "primary"];

    const path = genSvgIcon({
      ...colorExtends,
      ...props?.colorExtends,
    });
    const mergedProps = mergeProps([componentProps, props]);

    return (
      <SvgIcon
        aria-label={`${displayName}-icon`}
        ref={ref}
        {...mergedProps}
        children={path}
      />
    );
  }

  if (process.env.NODE_ENV !== "production") {
    Component.displayName = `${displayName}-icon`;
  }
  Component.muiName = SvgIcon.muiName;

  return React.memo(React.forwardRef(Component)) as unknown as typeof SvgIcon;
}

/**
 * Creates MUI SvgIcon.
 *
 * @param {React.ReactNode} path - Path of svg.
 * @param displayName - The display Name of svg.
 * @param componentProps - Optional component svg props.
 * @returns SvgIcon Component
 */
export default function createSvgIcon(
  path: ((props: SvgIconProps) => React.ReactNode) | React.ReactNode,
  displayName: string,
  componentProps?: SvgIconProps,
): typeof SvgIcon {
  function Component(props: SvgIconProps, ref: SvgIconProps["ref"]) {
    const resolvedPath = resolveMaybeFn(path, { ...props, ref });
    const mergedProps = mergeProps([componentProps, props]);

    return (
      <SvgIcon
        aria-label={`${displayName}-icon`}
        ref={ref}
        {...mergedProps}
        children={resolvedPath}
      />
    );
  }

  if (process.env.NODE_ENV !== "production") {
    Component.displayName = `${displayName}-icon`;
  }
  Component.muiName = SvgIcon.muiName;

  return React.memo(React.forwardRef(Component)) as unknown as typeof SvgIcon;
}
