"use client";

import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { Theme } from "../../theme";
import { memoTheme } from "@/UI/material/utils";

export const muiXClockCustomization: PickerComponents<Theme>["MuiClock"] = {
  styleOverrides: {
    clock: memoTheme(({ theme }) => ({
      backgroundColor: (theme.vars || theme).palette.background.neutral,
    })),
  },
};
