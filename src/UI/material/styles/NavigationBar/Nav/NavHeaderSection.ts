"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navHeaderSectionStyles(theme: Theme): CSSInterpolation {
  const spacing = (theme.vars || theme).spacing;

  return {
    display: "flex",
    alignItems: "center",
    paddingTop: `calc(2.5 * ${spacing})`,
    paddingBottom: spacing,
    paddingLeft: `calc(3.5 * ${spacing})`,

    variants: [
      {
        props: {
          orientation: "vertical",
        },
        style: {
          paddingRight: `calc(2.5 * ${spacing})`,
        },
      },
      {
        props: {
          density: "compact",
        },
        style: {
          padding: `calc(2.5 * ${spacing}) calc(2 * ${spacing})`,
        },
      },
    ],
  };
}
