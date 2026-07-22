"use client";

import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { Theme } from "../../theme";
import { memoTheme } from "@/UI/material/utils";

export const muiXPickerPopperCustomization: PickerComponents<Theme>["MuiPickerPopper"] =
  {
    styleOverrides: {
      paper: memoTheme(({ theme }) => ({
        backgroundImage: "none",
        backgroundColor: (theme.vars || theme).palette.background.paper,
        boxShadow: (theme.vars || theme).customShadows.dropdown,
      })),
    },
  };
