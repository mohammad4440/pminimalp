"use client";

import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import { scrollbarClasses, ScrollBarOwnProps } from "../Scrollbar";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";

export function scrollbarRootStyles(theme: Theme): CSSInterpolation {
  return {
    variants: [
      {
        props: {
          disableRootStyles: false,
        },
        style: {
          minWidth: 0,
          minHeight: 0,
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",

          [`& .${scrollbarClasses["scrollbar:before"]}`]: {
            backgroundColor: (theme.vars || theme).palette.grey[500],
          },
        },
      },
      {
        props: {
          fillContent: true,
        },
        style: {
          [`& .${scrollbarClasses.content}`]: {
            display: "flex",
            flex: "1 1 auto",
            minHeight: "100%",
            flexDirection: "column",
          },
        },
      },
      {
        props: ({ scrollBarTheme }: ScrollBarOwnProps) => scrollBarTheme,
        style: ({
          scrollBarTheme: scrollBarThemeStyles,
        }: ScrollBarOwnProps) => {
          const scrollBarTheme = resolveMaybeFn(scrollBarThemeStyles, theme);
          const styles = {} as Record<string, any>;

          Object.keys(scrollBarTheme ?? {}).forEach((scThemeKey) => {
            const styleKey = `& .${(scrollbarClasses as never)[scThemeKey]}`;
            const value = (scrollBarTheme as never)[scThemeKey];
            styles[styleKey] = value;
          });

          return styles;
        },
      },
    ],
  };
}
