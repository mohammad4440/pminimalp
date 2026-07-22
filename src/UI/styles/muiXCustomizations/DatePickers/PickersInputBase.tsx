"use client";

import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { Theme } from "../../theme";
import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { pickersOutlinedInputClasses } from "@mui/x-date-pickers/PickersTextField";

export const muiXPickersInputBaseCustomization: PickerComponents<Theme>["MuiPickersInputBase"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          variants: [
            ...Object.entries(theme.palette).filter(
              createSimplePaletteValueFilter() as () => boolean,
            ),
            ["default"],
            ["standard"],
          ].map(([color]) => ({
            props: { color },
            style: {
              [`&.${pickersOutlinedInputClasses.focused}:not(.${pickersOutlinedInputClasses.error}) .${pickersOutlinedInputClasses.notchedOutline}`]:
                {
                  borderColor:
                    color === "default"
                      ? palette.text.secondary
                      : color === "standard"
                        ? palette.text.primary
                        : palette[color as "primary"].main,
                },
            },
          })),
        };
      }),
    },
  };
