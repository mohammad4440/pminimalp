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
  linearProgressClasses,
  getLinearProgressUtilityClass,
} from "@mui/material/LinearProgress";
import componentVariantStyles from "../../componentVariantStyles";
import { varAlpha } from "../../colorManipulator";

setComponentColorClasses(
  linearProgressClasses,
  getLinearProgressUtilityClass,
  true,
);

export const muiLinearProgressCustomization: Components<Theme>["MuiLinearProgress"] =
  {
    defaultProps: {
      color: "standard",
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;
        const radius = `calc(3 * ${(theme.vars || theme).shape.borderRadius})`;

        return {
          borderRadius: radius,
          [`& .${linearProgressClasses.bar1}, & .${linearProgressClasses.bar2}`]:
            {
              borderRadius: radius,
            },

          variants: [
            ...Object.entries(theme.palette).filter(
              createSimplePaletteValueFilter() as () => boolean,
            ),
            ["default"],
            ["standard"],
          ].map(([color]) => {
            const rootStyles = componentVariantStyles(color, "soft", {
              disableMouseHover: true,
            })(theme);

            const barStyles = componentVariantStyles(color, "text", {
              disableMouseHover: true,
            })(theme, { cssProperty: "backgroundColor" });

            const opacity = palette.action.disabledOpacity;
            const dashedStyles =
              color === "default"
                ? {
                    backgroundImage: `radial-gradient(${varAlpha(palette.grey["600Channel"], opacity)} 0%, ${varAlpha(palette.grey["600Channel"], opacity)} 16%, transparent 42%)`,
                  }
                : color === "standard"
                  ? {
                      backgroundImage: `radial-gradient(${varAlpha(palette.grey["900Channel"], opacity)} 0%, ${varAlpha(palette.grey["900Channel"], opacity)} 16%, transparent 42%)`,
                    }
                  : {
                      backgroundImage: `radial-gradient(${varAlpha(palette[color as "primary"].mainChannel, opacity)} 0%, ${varAlpha(palette[color as "primary"].mainChannel, opacity)} 16%, transparent 42%)`,
                    };

            return {
              props: { color },
              style: {
                backgroundColor: rootStyles.backgroundColor,

                [`& .${linearProgressClasses.bar1}`]: barStyles,
                [`& .${linearProgressClasses.bar2}`]: {
                  ...barStyles,
                  opacity: 0.4,
                },

                [`& .${linearProgressClasses.dashed}`]: dashedStyles,
              },
            };
          }),
        };
      }),
    },
  };

declare module "@mui/material/LinearProgress" {
  interface LinearProgressPropsColorOverrides
    extends Record<ComponentColorKey, true> {}
  interface LinearProgressClasses extends ComponentColorClasses<true> {}
}
