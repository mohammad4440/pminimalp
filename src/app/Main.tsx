"use client";

import * as React from "react";
import Stack from "@mui/material/Stack";
import createTheme from "@/UI/styles/createTheme";
import ThemeProvider from "@/UI/styles/ThemeProvider";
import NavModeSelectTheme from "./layout/components/NavModeSelectTheme";
import { CssVarsThemeOptions } from "@/UI/styles/theme";
import CssBaseline from "@mui/material/CssBaseline";
import DbApiProvider from "./layout/providers/DbApiProvider";
import Snackbar from "@/UI/material/Snackbar";
import { Components } from "@/UI/styles/components";
import { Theme } from "@/UI/styles/theme";

const components: Components<Theme> = {
  RuiNavigationBarNavItem: {
    // styleOverrides: {
    //   item: (props) => {
    //     return {};
    //   },
    // },
  },
};

const Main = ({ children }: { children: React.ReactNode }) => {
  const theme = React.useMemo(() => createTheme({ components }), []);

  const renderMode = (
    <Stack
      sx={{
        position: "fixed",
        top: 10,
        left: 960,
        zIndex: 1500,
      }}
    >
      <NavModeSelectTheme />
    </Stack>
  );

  return (
    <ThemeProvider theme={theme} disableTransitionOnChange mode="light">
      <DbApiProvider>
        {children}
        {renderMode}
      </DbApiProvider>

      <CssBaseline />
      <Snackbar />
    </ThemeProvider>
  );
};

export default Main;
