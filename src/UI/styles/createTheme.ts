"use client";

import { createTheme as MuiCreateTheme } from "@mui/material/styles";
import {
  CssVarsThemeOptions,
  PaletteOptions,
  Theme,
  ThemeOptions,
} from "./theme";
import deepmerge from "../utils/deepmerge";
import { MinimalTheme, createMinimalThemeInput } from "./theme/minimal/theme";
import {
  muiComponentsThemeOverrides,
  typographyVariantStyles,
} from "./customizations";
import { muiXComponentsThemeOverrides } from "./muiXCustomizations";

const generateTheme = (themeStyle: string) => {
  if (themeStyle === "minimal") {
    const minimalThemeInputLight = createMinimalThemeInput({
      mode: "light",
    });
    const minimalThemeInputDark = createMinimalThemeInput({
      mode: "dark",
    });

    return {
      createShadow: minimalThemeInputLight.createShadow,
      shape: minimalThemeInputLight.shape,
      colorSchemes: {
        light: {
          palette: minimalThemeInputLight.palette,
          shadows: minimalThemeInputLight.shadows,
          customShadows: minimalThemeInputLight.customShadows,
          opacity: minimalThemeInputLight.opacity,
        },
        dark: {
          palette: minimalThemeInputDark.palette,
          shadows: minimalThemeInputDark.shadows,
          customShadows: minimalThemeInputDark.customShadows,
          opacity: minimalThemeInputDark.opacity,
        },
      },
      typography: typographyVariantStyles,
    };
  }
};

/**
 * Generate a theme base on the options received.
 * @param options Takes an incomplete theme object and adds the missing parts.
 * @param args Deep merge the arguments with the about to be returned theme.
 * @returns A complete, ready-to-use theme object.
 */
export default function createTheme(
  options?: Omit<ThemeOptions, "components"> &
    Pick<
      CssVarsThemeOptions,
      "defaultColorScheme" | "colorSchemes" | "components"
    > & {
      cssVariables?:
        | boolean
        | Pick<
            CssVarsThemeOptions,
            | "colorSchemeSelector"
            | "rootSelector"
            | "disableCssColorScheme"
            | "cssVarPrefix"
            | "shouldSkipGeneratingVar"
          >;
      /**
       * Defines the theme style.
       * @default "minimal"
       */
      themeStyle?: "minimal" | "material";
    },
  // cast type to skip module augmentation test
  ...args: object[]
): Theme {
  const themeStyle = options?.themeStyle ?? "minimal";

  return MuiCreateTheme(
    deepmerge(
      {
        components: {
          ...muiComponentsThemeOverrides,
          ...muiXComponentsThemeOverrides,
        },
        ...generateTheme(themeStyle),
        cssVariables: {
          colorSchemeSelector: "data-color-scheme",
          cssVarPrefix: "",
        },
      } as object,
      options as object,
    ),
    ...args,
  ) as Theme;
}

type Palette = Omit<PaletteOptions, "grey"> & MinimalTheme["palette"];

export type ThemeVarsOptions = Pick<
  Theme,
  "zIndex" | "shape" | "palette" | "shadows" | "customShadows" | "opacity"
> &
  Pick<MinimalTheme, "spacing">;

declare module "@mui/material/styles" {
  interface Theme {
    /**
     * Create custom shadow
     */
    createShadow: MinimalTheme["createShadow"];
    /**
     * Palette
     */
    palette: Palette;
    /**
     * CustomShadows
     */
    shadows: MinimalTheme["shadows"];
    /**
     * CustomShadows
     */
    customShadows: MinimalTheme["customShadows"];
    /**
     * Opacity
     */
    opacity: MinimalTheme["opacity"];
    /**
     * Theme vars
     */
    vars: ThemeVarsOptions;
  }
}
