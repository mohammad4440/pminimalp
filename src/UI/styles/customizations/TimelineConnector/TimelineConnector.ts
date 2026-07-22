"use client";

import { memoTheme } from "@/UI/material/utils";
import { LabComponents } from "@mui/lab/themeAugmentation";
import { varAlpha } from "../../colorManipulator";

export const muiTimelineConnectorCustomization: LabComponents["MuiTimelineConnector"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        backgroundColor: varAlpha(
          (theme.vars || theme).palette.grey["500Channel"],
          "32%",
        ),
      })),
    },
  };
