"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navItemElementContainerStyles(theme: Theme): CSSInterpolation {
  return {
    display: "inline-flex",
    flex: "1 1 auto",
    flexDirection: "column",

    variants: [
      {
        props: {
          variant: "header",
        },
        style: {
          width: "auto",
          overflow: "hidden",
          transition: theme.transitions.create("color", {
            duration: theme.transitions.duration.standard,
          }),
        },
      },
    ],
  };
}
