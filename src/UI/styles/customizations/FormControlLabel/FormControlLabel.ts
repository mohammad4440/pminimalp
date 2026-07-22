"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";
import { formControlLabelClasses } from "@mui/material/FormControlLabel";

export const muiFormControlLabelCustomization: Components<Theme>["MuiFormControlLabel"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      label: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          fontSize: pxToRem(15),

          [`&.${formControlLabelClasses.label}.${formControlLabelClasses.disabled}`]:
            {
              color: palette.action.disabled,
            },

          ...theme.applyStyles("dark", {
            [`&.${formControlLabelClasses.label}.${formControlLabelClasses.disabled}`]:
              {
                color: palette.text.disabled,
              },
          }),
        };
      }),
    },
  };
