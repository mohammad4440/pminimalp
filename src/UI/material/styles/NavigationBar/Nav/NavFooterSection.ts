"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navFooterSectionStyles(theme: Theme): CSSInterpolation {
  return {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "column",
    flex: "1 1 auto",
    padding: `calc(2 * ${(theme.vars || theme).spacing})`,

    variants: [
      {
        props: {
          density: "compact",
        },
        style: {
          "--spacing": "2px",
        },
      },
      {
        props: {
          density: "standard",
        },
        style: {
          "--spacing": "4px",
        },
      },
      {
        props: {
          density: "comfortable",
        },
        style: {
          "--spacing": "8px",
        },
      },
      {
        props: {
          orientation: "horizontal",
        },
        style: {
          width: "auto",
        },
      },
    ],
  };
}
