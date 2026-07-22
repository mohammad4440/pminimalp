"use client";

import {
  checkboxClasses,
  getCheckboxUtilityClass,
} from "@mui/material/Checkbox";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import componentVariantStyles from "../../componentVariantStyles";
import {
  CheckBox,
  CheckBoxBlankOutlined,
  CheckBoxIndeterminate,
} from "@/UI/icons/minimal";

setComponentColorClasses(checkboxClasses, getCheckboxUtilityClass, true);

export const muiCheckboxCustomization: Components<Theme>["MuiCheckbox"] = {
  defaultProps: {
    size: "small",
    icon: <CheckBoxBlankOutlined />,
    checkedIcon: <CheckBox />,
    indeterminateIcon: <CheckBoxIndeterminate />,
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      return {
        padding: "8px",

        variants: [
          ...[
            ...Object.entries(theme.palette).filter(
              createSimplePaletteValueFilter() as () => boolean,
            ),
            ["default"],
            ["standard"],
          ].map((color) => ({
            props: { color },
            style: {
              [`&.${checkboxClasses.checked}, &.${checkboxClasses.indeterminate}`]:
                componentVariantStyles(color, "text")(theme, {
                  omitBackgroundProperty: true,
                }),
            },
          })),
          {
            props: {
              disabled: true,
            },
            style: {
              [`&.${checkboxClasses.disabled}`]: {
                color: (theme.vars || theme).palette.grey[500],
                boxShadow: "none",
                cursor: "default",
                pointerEvents: "none",
              },
            },
          },
        ],
      };
    }),
  },
};

declare module "@mui/material/Checkbox" {
  interface CheckboxPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface CheckboxClasses extends ComponentColorClasses<true> {}
}
