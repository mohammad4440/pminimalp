"use client";

import {
  ThemeWithProps as MuiThemeWithProps,
  ThemedProps as MuiThemedProps,
  useThemeProps as useMuiThemeProps,
} from "@mui/material/styles";

export interface ThemeWithProps extends MuiThemeWithProps {}
export type ThemedProps<Theme, Name extends keyof any> = MuiThemedProps<
  Theme,
  Name
>;

/**
 * Merges input `props` with the `defaultProps` for a component that were defined in the theme.
 *
 * The `defaultProps` are defined in the theme under `theme.components[componentName].defaultProps`.
 *
 * @example
 *
 * ```tsx
 * const createTheme = () => ({
 *   components: {
 *     MuiStat: {
 *       defaultProps: {
 *         variant: 'outlined',
 *       },
 *     },
 *   },
 * });
 *
 * function Stat(props) {
 *   const themeProps = useThemeProps({ props, name: 'MuiStat' });
 *   return <div {...themeProps} />;
 * }
 * ```
 *
 * @param params.props The input props
 * @param params.name The name of the component as defined in the theme
 */
export default function useThemeProps<
  Theme extends ThemeWithProps,
  Props,
  Name extends keyof any,
>(params: { props: Props; name: Name }): Props & ThemedProps<Theme, Name> {
  return useMuiThemeProps(params) as Props & ThemedProps<Theme, Name>;
}
