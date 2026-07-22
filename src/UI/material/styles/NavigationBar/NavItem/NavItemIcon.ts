"use client";

import { navVars } from "@/UI/material/NavigationBar";
import { CSSInterpolation } from "@/UI/styles/styled";

export function navItemIconStyles(): CSSInterpolation {
  const iconSize = navVars.item.icon.size;

  return {
    display: "inline-flex",

    "& > svg": {
      width: iconSize,
      height: iconSize,
    },

    variants: [
      {
        props: {
          density: "compact",
        },
        style: {
          "& > svg": {
            width: `calc(${iconSize} - 2px)`,
            height: `calc(${iconSize} - 2px)`,
          },
        },
      },
    ],
  };
}
