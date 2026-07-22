"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import {
  formLabelClasses,
  getFormLabelUtilityClasses,
} from "@mui/material/FormLabel";
import componentVariantStyles from "../../componentVariantStyles";

setComponentColorClasses(formLabelClasses, getFormLabelUtilityClasses, true);

export const muiFormLabelCustomization: Components<Theme>["MuiFormLabel"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      return {
        fontWeight: theme.typography.fontWeightRegular,

        variants: [
          ...Object.entries(theme.palette).filter(
            createSimplePaletteValueFilter() as () => boolean,
          ),
          ["default"],
          ["standard"],
        ].map(([color]) => ({
          props: { color, error: false },
          style: {
            [`&.${formLabelClasses.focused}:not(.${formLabelClasses.error})`]:
              componentVariantStyles(color, "text", {
                disableMouseHover: true,
              })(theme, { omitBackgroundProperty: true }),
          },
        })),
      };
    }),
  },
};

declare module "@mui/material/FormLabel" {
  interface FormLabelPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface FormLabelClasses extends ComponentColorClasses<true> {}
}
