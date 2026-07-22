"use client";

import { navDensity, navVars } from "@/UI/material/NavigationBar";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";

export function navLayoutStyles(theme: Theme): CSSInterpolation {
  return {
    display: "flex",
    flex: "1 1 auto",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: navVars.layout.bg,
    transition: `padding-left ${navVars.layout.transition.duration} ${navVars.layout.transition.easing} 0ms`,

    variants: navDensity.map((density) => ({
      props: {
        orientation: "vertical",
        density: density,
      },
      style: {
        [theme.breakpoints.up("lg")]: {
          paddingLeft: navVars.layout.vertical.width[density],
        },
      },
    })),
  };
}
