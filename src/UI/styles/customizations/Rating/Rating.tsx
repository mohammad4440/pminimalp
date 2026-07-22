"use client";

import { Components } from "../../components";
import { memoTheme } from "@/UI/material/utils";
import { Theme } from "../../theme";
import { varAlpha } from "../../colorManipulator";
import { Star } from "@/UI/icons/minimal";

type IconRootStylesOwnerState = {
  iconActive: boolean;
  iconEmpty: boolean;
};
export const muiRatingCustomization: Components<Theme>["MuiRating"] = {
  defaultProps: {
    icon: <Star />,
    emptyIcon: <Star />,
  },
  styleOverrides: {
    root: {
      color: "rgb(250, 175, 0)",
    },
    icon: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;
      return {
        variants: [
          {
            props: ({ ownerState }: { ownerState: IconRootStylesOwnerState }) =>
              ownerState.iconEmpty,
            style: {
              color: varAlpha(
                palette.grey["500Channel"],
                `calc(${palette.action.disabledOpacity} * 100%)`,
              ),
            },
          },
        ],
      };
    }),
  },
};
