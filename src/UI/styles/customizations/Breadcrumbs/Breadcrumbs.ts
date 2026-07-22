"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { breadcrumbsClasses } from "@mui/material/Breadcrumbs";
import { pxToRem } from "@/UI/utils/font";

export const muiBreadcrumbsCustomization: Components<Theme>["MuiBreadcrumbs"] =
  {
    styleOverrides: {
      root: memoTheme(({ theme }) => ({
        color: (theme.vars || theme).palette.grey[600],
        fontSize: pxToRem(15),

        [`& .${breadcrumbsClasses.separator}`]: {
          marginLeft: "14px",
          marginRight: "14px",
        },

        ...theme.applyStyles("dark", {
          color: (theme.vars || theme).palette.grey[500],
        }),
      })),
    },
  };
