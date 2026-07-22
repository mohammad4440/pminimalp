"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navTreeViewNavStyles(theme: Theme): CSSInterpolation {
  const themeSpacing = (theme.vars || theme).spacing;

  return {
    flex: "1 1 auto",
    paddingLeft: "calc(2 * var(--treeView-spacing))",
    paddingRight: "calc(2 * var(--treeView-spacing))",

    variants: [
      {
        props: {
          orientation: "horizontal",
        },
        style: {
          display: "flex",
          alignItems: "center",
          marginLeft: "auto",
        },
      },
      {
        props: {
          orientation: "vertical",
        },
        style: {
          paddingBottom: "calc(2 * var(--treeView-spacing))",
        },
      },
      {
        props: {
          density: "compact",
        },
        style: {
          "--treeView-spacing": `calc(${themeSpacing} - 6px)`,
        },
      },
      {
        props: {
          density: "standard",
        },
        style: {
          "--treeView-spacing": `calc(0.5 * ${themeSpacing})`,
        },
      },
      {
        props: {
          density: "comfortable",
        },
        style: {
          "--treeView-spacing": themeSpacing,
        },
      },
    ],
  };
}
