"use client";

import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { Theme } from "../../theme";
import { memoTheme } from "@/UI/material/utils";
import { buttonClasses } from "@mui/material/Button";
import { buttonColorAndVariantStyles } from "../../customizations/Button/styles";

export const muiXPickersLayoutCustomization: PickerComponents<Theme>["MuiPickersLayout"] =
  {
    styleOverrides: {
      actionBar: memoTheme(({ theme }) => {
        const spacing = (theme.vars || theme).spacing;

        return {
          padding: `calc(2 * ${spacing})`,

          [`& .${buttonClasses.root}:last-of-type`]:
            buttonColorAndVariantStyles("standard", { variant: "filled" })(
              theme,
            ),

          "&>:not(:first-of-type)": {
            marginLeft: `calc(1.5 * ${spacing})`,
          },
        };
      }),
    },
  };
