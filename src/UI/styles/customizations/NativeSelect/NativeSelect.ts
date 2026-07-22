"use client";

import { ArrowIosDownward } from "@/UI/icons/minimal";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";
import { memoTheme } from "@/UI/material/utils";
import { svgIconClasses } from "@mui/material";

export const muiNativeSelectCustomization: Components<Theme>["MuiNativeSelect"] =
  {
    defaultProps: {
      IconComponent: ArrowIosDownward,
      color: "standard",
    },
    styleOverrides: {
      icon: memoTheme(() => ({
        fontSize: pxToRem(24),
        width: 18,
        height: 18,
        top: "calc(50% - 9px)",

        variants: [
          {
            props: {
              variant: "filled",
            },
            style: {
              right: 10,
            },
          },
          {
            props: {
              variant: "outlined",
            },
            style: {
              right: 10,
            },
          },
        ],
      })),
    },
  };
