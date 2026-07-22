"use client";

import { ChipOwnProps } from "@mui/material/Chip";
import createComponentVariantStyles from "../../createComponentVariantStyles";
import { CSSProperties, Theme } from "../../theme";
import componentVariantStyles from "../../componentVariantStyles";

export const chipColorAndVariantStyles = createComponentVariantStyles<
  Pick<ChipOwnProps, "clickable">
>((_, params) => ({
  filled: {
    backgroundColorOnHover: "dark",
    useBoxShadowOnHover: true,
    disableMouseHover: !params?.clickable,
  },
  outlined: {
    useOutlinedBoxShadowOnHover: true,
    disableMouseHover: !params?.clickable,
  },
  text: {
    disableMouseHover: !params?.clickable,
  },
  soft: {
    backgroundColorOnHover: "soft",
    disableMouseHover: !params?.clickable,
  },
  waterSoft: {
    backgroundColorOnHover: "light",
    disableMouseHover: !params?.clickable,
  },
  inverted: {
    backgroundColorOnHover: "inverted",
    disableMouseHover: !params?.clickable,
  },
}));

export function chipAvatarStyles(
  theme: Theme,
  color: ChipOwnProps["color"] = "standard",
): CSSProperties {
  return {
    ...componentVariantStyles(color, "filled", {
      disableMouseHover: true,
      backgroundColor: "dark",
    })(theme),

    ...(color === "warning"
      ? {
          color: "#fff",
        }
      : color === "default"
        ? theme.applyStyles("dark", {
            color: "#000",
          })
        : {}),
  } as CSSProperties;
}

export function chipDeleteIconStyles(
  theme: Theme,
  variant: ChipOwnProps["variant"] = "filled",
  color: ChipOwnProps["color"] = "standard",
): CSSProperties {
  const textVariant = componentVariantStyles(color, "text", {
    disableMouseHover: true,
  });

  return {
    color: "color-mix(in srgb, currentColor calc(0.6 * 100%), transparent)",

    ...(variant === "filled"
      ? {
          "&:hover": {
            color: color === "default" ? "#000" : "#fff",
          },
          ...theme.applyStyles("dark", {
            "&:hover": {
              color:
                color === "standard" || color === "default" ? "#000" : "#fff",
            },
          }),
        }
      : variant === "soft" || variant === "inverted"
        ? {
            "&:hover": textVariant(theme),
          }
        : {
            "&:hover": textVariant(theme),
          }),
  } as CSSProperties;
}
