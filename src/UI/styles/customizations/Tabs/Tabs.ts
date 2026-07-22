"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { TabsOwnProps } from "@mui/material/Tabs";
import { tabClasses } from "@mui/material/Tab";

/**
 * The custom vars for Tabs component.
 *
 * This will only work if Tabs `data-custom=true`.
 */
export const tabsCustomCssVars = {
  itemPaddingX: "var(--item-padding-x)",
  listPaddingX: "var(--list-padding-x)",
  indicatorRadius: "var(--indicator-radius)",
  indicatorBg: "var(--indicator-bg)",
  indicatorShadow: "var(--indicator-shadow)",
};

export const muiTabsCustomization: Components<Theme>["MuiTabs"] = {
  defaultProps: {
    textColor: "inherit",
  },
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;

      return {
        variants: [
          {
            props: {
              "data-custom": true,
            },
            style: {
              "--item-padding-x": "16px",
              "--list-padding-x": "8px",
              "--indicator-radius": "8px",
              "--indicator-bg": palette.common.white,
              "--indicator-shadow": (theme.vars || theme).customShadows.z1,

              backgroundColor: palette.background.neutral,
              borderRadius: (theme.vars || theme).shape.borderRadius,

              ...theme.applyStyles("dark", {
                "--indicator-bg": palette.common.black,
              }),
            },
          },
        ],
      };
    }),
    scroller: {
      overflow: "auto hidden",
      scrollbarWidth: "none",
    },
    list: memoTheme(({ theme }) => ({
      variants: [
        {
          props: (p: TabsOwnProps) => !p["data-custom"],
          style: {
            gap: `calc(5 * ${(theme.vars || theme).spacing})`,
          },
        },
        {
          props: {
            textColor: "inherit",
          },
          style: {
            [`& .${tabClasses.root}.${tabClasses.selected}`]: {
              color: "inherit",
            },
          },
        },
        {
          props: {
            "data-custom": true,
            orientation: "horizontal",
          },
          style: {
            width: "100%",
            paddingLeft: tabsCustomCssVars.listPaddingX,
            paddingRight: tabsCustomCssVars.listPaddingX,

            [`& .${tabClasses.root}`]: {
              zIndex: 1,
              minHeight: 52,
              paddingLeft: tabsCustomCssVars.itemPaddingX,
              paddingRight: tabsCustomCssVars.itemPaddingX,
            },
          },
        },
        {
          props: {
            "data-custom": true,
            orientation: "vertical",
          },
          style: {
            width: "100%",
            paddingTop: tabsCustomCssVars.listPaddingX,
            paddingBottom: tabsCustomCssVars.listPaddingX,

            [`& .${tabClasses.root}`]: {
              zIndex: 1,
              minHeight: 52,
              paddingLeft: tabsCustomCssVars.itemPaddingX,
              paddingRight: tabsCustomCssVars.itemPaddingX,
            },
          },
        },
      ],
    })),
    indicator: memoTheme(() => ({
      variants: [
        {
          props: {
            textColor: "inherit",
          },
          style: {
            backgroundColor: "currentColor",
          },
        },

        {
          props: {
            "data-custom": true,
            orientation: "horizontal",
          },
          style: {
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "transparent",

            "&:before": {
              content: '""',
              width: "100%",
              borderRadius: tabsCustomCssVars.indicatorRadius,
              backgroundColor: tabsCustomCssVars.indicatorBg,
              boxShadow: tabsCustomCssVars.indicatorShadow,
              height: `calc(100% - calc(${tabsCustomCssVars.listPaddingX}) * 2)`,
            },
          },
        },
        {
          props: {
            "data-custom": true,
            orientation: "vertical",
          },
          style: {
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "transparent",

            "&:before": {
              content: '""',
              height: "100%",
              borderRadius: tabsCustomCssVars.indicatorRadius,
              backgroundColor: tabsCustomCssVars.indicatorBg,
              boxShadow: tabsCustomCssVars.indicatorShadow,
              width: `calc(100% - calc(${tabsCustomCssVars.listPaddingX}) * 2)`,
            },
          },
        },
      ],
    })),
  },
};

declare module "@mui/material/Tabs" {
  interface TabsOwnProps {
    /**
     * If it's true the custom styles will be applied.
     */
    "data-custom"?: boolean;
  }
}
