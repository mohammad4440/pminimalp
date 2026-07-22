"use client";

import { navItemClasses, navVars } from "@/UI/material/NavigationBar";
import { paperRootBackgroundStyles } from "@/UI/styles/customizations";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navTransitionGroupCollapseRootStyles(
  theme: Theme,
): CSSInterpolation {
  return {
    transition: theme.transitions.create("height", {
      duration: theme.transitions.duration.standard,
    }),

    [`&.${navItemClasses.itemsTransitionGroup}`]: {
      paddingLeft: `calc(${navVars.item.pl} + 12px)`,
    },
  };
}

export function navTransitionGroupPopperRootStyles(
  theme: Theme,
): CSSInterpolation {
  return {
    [`& .${navItemClasses.root__ul}`]: {
      flexDirection: "column",
    },
    zIndex: `calc(${theme.vars.zIndex.drawer} + 1)`,
  };
}

export function navTransitionGroupULStyles(theme: Theme): CSSInterpolation {
  return {
    flex: "1 1 auto",
    display: "flex",
    flexDirection: "column",
    gap: navVars.item.gap,
    padding: 0,
    margin: 0,
    listStyleType: "none",

    variants: [
      {
        props: {
          orientation: "horizontal",
        },
        style: {
          flexDirection: "row",
        },
      },
      {
        props: {
          variant: "item",
          expansionMode: "collapse",
        },
        style: {
          position: "relative",
          paddingTop: navVars.item.gap,
          paddingLeft: navVars.item.bullet.size,

          "&::before": {
            top: 0,
            left: 0,
            width: 2,
            content: "''",
            position: "absolute",
            backgroundColor: navVars.item.bullet.color,
            bottom: `calc(${navVars.item.sub.height} - 2px - ${navVars.item.bullet.size} / 2)`,
          },
        },
      },
    ],
  };
}

/**
 * Style applied to the popper transition `Grow` component.
 */
export function navTransitionGroupPopperTransitionStyles(
  theme: Theme,
): CSSInterpolation {
  const spacing = (theme.vars || theme).spacing;

  return {
    width: 180,
    ...paperRootBackgroundStyles(theme),
    boxShadow: (theme.vars || theme).customShadows.dropdown,
    padding: `calc(0.5 * ${spacing})`,

    variants: [
      {
        props: {
          expansionMode: "popper",
          orientation: "horizontal",
        },
        style: {
          marginTop: `calc(0.75 * ${spacing})`,
        },
      },
      {
        props: {
          expansionMode: "popper",
          orientation: "vertical",
        },
        style: {
          marginLeft: `calc(1.25 * ${spacing})`,
        },
      },
    ],
  };
}
