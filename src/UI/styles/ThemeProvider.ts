"use client";

import { DefaultTheme } from "@mui/system";
import {
  ThemeProviderProps as MuiThemeProviderProps,
  ThemeProvider as MuiThemeProvider,
} from "@mui/material/styles";

export interface ThemeProviderProps<Theme = DefaultTheme>
  extends MuiThemeProviderProps<Theme> {}

export default function ThemeProvider<Theme = DefaultTheme>({
  theme,
  ...props
}: ThemeProviderProps<Theme>): React.JSX.Element {
  return MuiThemeProvider({ theme, ...props });
}
