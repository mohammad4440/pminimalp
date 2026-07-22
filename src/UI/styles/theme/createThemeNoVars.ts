import {
  CssThemeVariables as MuiCssThemeVariables,
  ThemeOptions as MuiThemeOptions,
  Theme as MuiTheme,
} from "@mui/material/styles";

/**
 * To disable custom properties, use module augmentation
 *
 * @example
 * declare module '@mui/material/styles' {
 *   interface CssThemeVariables {
 *     enabled: true;
 *   }
 * }
 */
export interface CssThemeVariables extends MuiCssThemeVariables {}

export interface ThemeOptions extends MuiThemeOptions {}
/**
 * Our [TypeScript guide on theme customization](https://mui.com/material-ui/guides/typescript/#customization-of-theme) explains in detail how you would add custom properties.
 */
export interface Theme extends MuiTheme {}
