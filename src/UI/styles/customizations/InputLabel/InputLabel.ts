"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";
import {
  inputLabelClasses,
  InputLabelOwnProps,
} from "@mui/material/InputLabel";

export const muiInputLabelCustomization: Components<Theme>["MuiInputLabel"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        lineHeight: "24px",
        fontSize: pxToRem(15),

        [`&.${inputLabelClasses.disabled}`]: {
          color: palette.action.disabled,
        },

        variants: [
          {
            props: ({ ownerState }: { ownerState: InputLabelOwnProps }) =>
              !ownerState.shrink,
            style: {
              color: palette.text.disabled,
            },
          },
          {
            props: ({ ownerState }: { ownerState: InputLabelOwnProps }) =>
              ownerState.shrink,
            style: {
              fontWeight: theme.typography.fontWeightSemiBold,
              fontSize: pxToRem(16),
              color: (theme.vars || theme).palette.text.secondary,
            },
          },
        ],
      };
    }),
  },
};
