"use client";

import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { Theme } from "../../theme";

export const muiXDateTimePickerToolbarCustomization: PickerComponents<Theme>["MuiDateTimePickerToolbar"] =
  {
    styleOverrides: { timeDigitsContainer: { alignItems: "center" } },
  };

export const muiXPickersToolbarButtonCustomization: PickerComponents<Theme>["MuiPickersToolbarButton"] =
  {
    styleOverrides: {
      root: {
        minWidth: 36,
      },
    },
  };
