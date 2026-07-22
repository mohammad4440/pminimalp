"use client";

import { memoTheme } from "@/UI/material/utils";
import styled from "../../styled";
import gridMaterialSlots from "@mui/x-data-grid/material";
import { dividerClasses } from "@mui/material/Divider";
import { listItemIconClasses } from "@mui/material/ListItemIcon";
import { paperClasses } from "@mui/material/Paper";
import { paperRootBackgroundStyles } from "../../customizations/Paper";
import { gridClasses } from "@mui/x-data-grid";
import { listClasses } from "@mui/material/List";

export const BaseMenuItemStyled = styled(gridMaterialSlots.baseMenuItem)(
  memoTheme(({ theme }) => ({
    [`& + .${dividerClasses.root}`]: {
      margin: `calc(0.5 * ${(theme.vars || theme).spacing}) 0`,
    },

    [`& .${listItemIconClasses.root}`]: {
      minWidth: 0,
      marginRight: `calc(2 * ${(theme.vars || theme).spacing})`,
    },
  })),
);

export const BasePopperStyled = styled(gridMaterialSlots.basePopper)(
  ({ theme }) => ({
    [`& .${paperClasses.root}`]: {
      ...paperRootBackgroundStyles(theme),
      boxShadow: (theme.vars || theme).customShadows.dropdown,
      padding: `calc(0.5 * ${(theme.vars || theme).spacing})`,

      [`& .${listClasses.root}`]: {
        padding: 0,
      },
    },

    [`& .${gridClasses.menuList}`]: {
      padding: 0,
    },
  }),
);
