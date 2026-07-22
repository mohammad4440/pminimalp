"use client";

import {
  navDensity,
  navOrientation,
  navVars,
} from "@/UI/material/NavigationBar";
import { varAlpha } from "@/UI/styles/colorManipulator";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navRootNavStyles(theme: Theme): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: navVars.layout.zIndex,
    display: "flex",
    flexDirection: "column",
    backgroundColor: navVars.layout.bg,
    transition: `width ${navVars.layout.transition.duration} ${navVars.layout.transition.easing} 0ms`,

    variants: [
      {
        props: {
          orientation: "vertical",
        },
        style: {
          borderRight: `1px solid ${navVars.layout.border.color}`,
        },
      },
      {
        props: {
          orientation: "horizontal",
        },
        style: {
          borderBottom: `1px solid ${navVars.layout.border.color}`,
          position: "sticky",
          width: "100%",
          flexDirection: "row",
        },
      },
      ...navOrientation.flatMap((orientation) =>
        navDensity.map((density) => {
          const cssKey = orientation === "vertical" ? "width" : "height";

          return {
            props: {
              orientation,
              density,
            },
            style: {
              [cssKey]: (navVars.layout[orientation] as never)[cssKey][density],
              ...(orientation === "vertical" && {
                height: "100%",
              }),
            },
          };
        }),
      ),
    ],
  };
}
