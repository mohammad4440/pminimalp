"use client";

import {
  createSimplePaletteValueFilter,
  memoTheme,
  OverridableStringUnion,
} from "@/UI/material/utils";
import { Components } from "../../components";
import { ComponentColorKey, Theme } from "../../theme";
import { stepIconClasses } from "@mui/material/StepIcon";
import componentVariantStyles from "../../componentVariantStyles";

export const muiStepIconCustomization: Components<Theme>["MuiStepIcon"] = {
  defaultProps: {
    color: "primaryMain",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => ({
      variants: [
        ...Object.entries(theme.palette).filter(
          createSimplePaletteValueFilter() as () => boolean,
        ),
        ["default"],
        ["standard"],
      ].map(([color]) => ({
        props: { color },
        style: {
          [`&.${stepIconClasses.completed}, &.${stepIconClasses.active}`]:
            componentVariantStyles(color, "text", { disableMouseHover: true })(
              theme,
              { omitBackgroundProperty: true },
            ),
        },
      })),
    })),
  },
};

export interface StepIconPropsColorOverrides {}

declare module "@mui/material/StepIcon" {
  interface Props {
    /**
     * The color of the component.
     * It supports both default and custom theme colors.
     *
     * The color applied to the selected item.
     * @default 'primaryMain'
     */
    color?: OverridableStringUnion<
      ComponentColorKey,
      StepIconPropsColorOverrides
    >;
  }
}
