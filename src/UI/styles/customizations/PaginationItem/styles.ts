"use client";

import componentVariantStyles from "../../componentVariantStyles";
import createComponentVariantStyles from "../../createComponentVariantStyles";
import { ComponentColorKey } from "../../theme";

export const paginationItemVariants = [
  "text",
  "outlined",
  "soft",
  "inverted",
] as const;

export const paginationItemColorAndVariantStyles = (
  color: ComponentColorKey | string,
) => ({
  text: componentVariantStyles(color, "filled", {
    backgroundColorOnHover: "dark",
  }),
  outlined: componentVariantStyles(color, "outlined", {
    backgroundColor: "lighter",
    useOutlinedBoxShadowOnHover: true,
    sx: (theme) => ({
      boxShadow: `currentColor 0px 0px 0px 0.20px`,

      ...(color !== "default" &&
        color !== "standard" && {
          color: (theme.vars || theme).palette[color as "primary"].dark,
          ...theme.applyStyles("dark", {
            color: (theme.vars || theme).palette[color as "primary"].main,
          }),
        }),
    }),
  }),
  soft: componentVariantStyles(color, "soft", {
    backgroundColorOnHover: "soft",
  }),
  inverted: componentVariantStyles(color, "inverted", {
    backgroundColorOnHover: "inverted",
  }),
});

export const paginationItemColorAndVariantStyles2 =
  createComponentVariantStyles((color) => ({
    filled: {
      backgroundColorOnHover: "dark",
    },
    outlined: {
      backgroundColor: "lighter",
      useOutlinedBoxShadowOnHover: true,
      sx: (theme) => ({
        boxShadow: `currentColor 0px 0px 0px 0.40px`,

        ...(color !== "default" &&
          color !== "standard" && {
            color: (theme.vars || theme).palette[color as "primary"].dark,
            ...theme.applyStyles("dark", {
              color: (theme.vars || theme).palette[color as "primary"].main,
            }),
          }),
      }),
    },
    soft: {
      backgroundColorOnHover: "soft",
    },
    waterSoft: {
      backgroundColorOnHover: "light",
    },
    inverted: {
      backgroundColorOnHover: "inverted",
    },
  }));
