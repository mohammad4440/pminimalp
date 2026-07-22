"use client";

import { stepLabelClasses } from "@mui/material/StepLabel";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { memoTheme } from "@/UI/material/utils";

export const muiStepLabelCustomization: Components<Theme>["MuiStepLabel"] = {
  styleOverrides: {
    root: memoTheme(() => ({
      [`&.${stepLabelClasses.alternativeLabel}`]: {
        flexDirection: "column",
      },
    })),
    label: {
      lineHeight: (22 / 14).toFixed(5),
    },
  },
};
