"use client";

import * as React from "react";
import {
  useColorScheme as useMuiColorScheme,
  Experimental_CssVarsProvider as MuiExperimental_CssVarsProvider,
} from "@mui/material/styles";

export function Experimental_CssVarsProvider(props: any): React.JSX.Element {
  return MuiExperimental_CssVarsProvider(props);
}

const useColorScheme = useMuiColorScheme;

export default useColorScheme;
