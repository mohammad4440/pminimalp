"use client";

import { createSimplePaletteValueFilter, memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import { RadioButtonChecked, RadioButtonUnchecked } from "@/UI/icons/minimal";
import { getRadioUtilityClass, radioClasses } from "@mui/material/Radio";
import componentVariantStyles from "../../componentVariantStyles";

setComponentColorClasses(radioClasses, getRadioUtilityClass, true);

export const muiRadioCustomization: Components<Theme>["MuiRadio"] = {
  defaultProps: {
    checkedIcon: <RadioButtonChecked />,
    icon: <RadioButtonUnchecked />,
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
          [`&.${radioClasses.checked}`]: componentVariantStyles(color, "text")(
            theme,
            { omitBackgroundProperty: true },
          ),
        },
      })),
    })),
  },
};

declare module "@mui/material/Radio" {
  interface RadioPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface RadioClasses extends ComponentColorClasses<true> {}
}
