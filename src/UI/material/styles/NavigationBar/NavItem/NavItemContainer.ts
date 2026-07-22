"use client";

import { navVars } from "@/UI/material/NavigationBar";
import { navItemClasses } from "@/UI/material/NavigationBar/NavItem";
import { CSSInterpolation } from "@/UI/styles/styled";
import { Theme, CSSProperties } from "@/UI/styles/theme";
import { pxToRem } from "@/UI/utils/font";
import { varAlpha } from "@/UI/styles/colorManipulator";
import componentVariantStyles from "@/UI/styles/componentVariantStyles";
import { createSimplePaletteValueFilter } from "../../../utils";

export function navItemDisabledOrLoadingStyles(theme: Theme): CSSProperties {
  return {
    [`&.${navItemClasses.disabled}, &.${navItemClasses.loading}`]: {
      opacity: (theme.vars || theme).palette.action.disabledOpacity,
      pointerEvents: "none",
      cursor: "default",
    },
  };
}

export function navItemContainerRootStyles(theme: Theme): CSSInterpolation {
  const themeSpacing = (theme.vars || theme).spacing;
  const palette = (theme.vars || theme).palette;

  const selectedStyles = componentVariantStyles("standard", "waterSoft", {
    backgroundColorOnHover: "light",
  })(theme);

  const colors = [
    ...Object.entries(theme.palette).filter(
      createSimplePaletteValueFilter() as () => boolean,
    ),
    ["default"],
    ["standard"],
  ];

  return {
    variants: [
      {
        props: {
          variant: "item",
        },
        style: {
          width: "100%",
          overflow: "hidden",
          color: palette.grey[600],
          fontSize: pxToRem(14),
          borderRadius: navVars.item.radius,
          columnGap: `calc(1.5 * ${navVars.item.spacing})`,
          rowGap: `calc(0.5 * ${navVars.item.spacing})`,
          transition: theme.transitions.create("font-size", {
            duration: theme.transitions.duration.shorter,
          }),

          "&:hover": {
            backgroundColor: palette.action.hover,
          },
          [`&.${navItemClasses.focusVisible}`]: {
            backgroundColor: palette.action.hover,
          },

          ...navItemDisabledOrLoadingStyles(theme),
          [`&.${navItemClasses.selected}`]: selectedStyles,
          [`&.${navItemClasses.expanded}`]: selectedStyles,

          ...theme.applyStyles("dark", {
            color: palette.grey[500],
          }),
        },
      },
      ...colors.map(([color]) => {
        const activeStyles = componentVariantStyles(color, "waterSoft", {
          backgroundColorOnHover: "light",
        })(theme);

        return {
          props: { variant: "item", type: "root", activeColor: color },
          style: {
            [`&.${navItemClasses.active}`]: activeStyles,
          },
        };
      }),
      ...colors.map(([color]) => {
        const subActiveStyles = componentVariantStyles(color, "waterSoft", {
          backgroundColorOnHover: "light",
        })(theme);

        return {
          props: { variant: "item", type: "sub", subActiveColor: color },
          style: {
            [`&.${navItemClasses.active}.${navItemClasses.itemTypeSub}`]:
              subActiveStyles,
          },
        };
      }),
      /** item root styles */
      {
        props: {
          variant: "item",
          type: "root",
          orientation: "vertical",
        },
        style: {
          minHeight: navVars.item.root.height,
          paddingTop: navVars.item.pt,
          paddingRight: navVars.item.pr,
          paddingBottom: navVars.item.pb,
          paddingLeft: navVars.item.pl,
        },
      },
      {
        props: {
          variant: "item",
          type: "root",
          orientation: "horizontal",
        },
        style: {
          minHeight: `calc(${navVars.item.root.height} - 9px)`,
          columnGap: `calc(1.25 * ${navVars.item.spacing})`,
          paddingTop: navVars.item.pt,
          paddingRight: `calc(${navVars.item.pr} - 3px)`,
          paddingBottom: navVars.item.pb,
          paddingLeft: `calc(${navVars.item.pl} - 3px)`,
        },
      },

      {
        props: {
          variant: "item",
          type: "root",
          density: "compact",
          orientation: "vertical",
        },
        style: {
          flexDirection: "column",
          justifyContent: "center",
          fontSize: pxToRem(10),
          paddingTop: `calc(${navVars.item.pt} + 4px)`,
          paddingRight: `calc(${navVars.item.pr} - 4px)`,
          paddingBottom: `calc(${navVars.item.pb} + 4px)`,
          paddingLeft: `calc(${navVars.item.pl} - 8px)`,

          [`& .${navItemClasses.captionIcon}`]: {
            position: "absolute",
            top: 11,
            left: 6,
          },
        },
      },
      {
        props: {
          variant: "item",
          type: "root",
          density: "compact",
          orientation: "horizontal",
        },
        style: {
          minHeight: `calc(${navVars.item.root.height} - 12px)`,
          fontSize: pxToRem(12),
          paddingTop: navVars.item.pt,
          paddingRight: `calc(${navVars.item.pr} - 5px)`,
          paddingBottom: navVars.item.pb,
          paddingLeft: `calc(${navVars.item.pl} - 5px)`,
        },
      },
      {
        props: {
          variant: "item",
          type: "sub",
        },
        style: {
          minHeight: navVars.item.sub.height,
          paddingTop: navVars.item.pt,
          paddingRight: navVars.item.pr,
          paddingBottom: navVars.item.pb,
          paddingLeft: navVars.item.pl,
          overflow: "visible",
        },
      },
      {
        props: {
          type: "sub",
          expansionMode: "collapse",
        },
        style: {
          "&::before": {
            content: '""',
            left: 0,
            position: "absolute",
            width: navVars.item.bullet.size,
            height: navVars.item.bullet.size,
            backgroundColor: navVars.item.bullet.color,
            mask: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' fill='none' viewBox='0 0 14 14'%3E%3Cpath d='M1 1v4a8 8 0 0 0 8 8h4' stroke='%23efefef' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E") 50% 50% / 100% no-repeat`,
            transform: `translate(calc(${navVars.item.bullet.size} * -1), calc(${navVars.item.bullet.size} * -0.4))`,
          },
        },
      },

      /** for header ----------------- */
      {
        props: {
          variant: "header",
        },
        style: {
          width: "100%",
          fontWeight: theme.typography.fontWeightBold,
          fontSize: pxToRem(11),
          lineHeight: 1.5,
          display: "inline-flex",
          alignSelf: "flex-start",
          listStyle: "none",
          borderRadius: "50px",
          color: palette.action.disabled,
          gap: themeSpacing,
          padding: `calc(2 * ${themeSpacing}) ${themeSpacing} ${themeSpacing} calc(1.5 * ${themeSpacing})`,
          transition: theme.transitions.create(["color", "padding-left"], {
            duration: theme.transitions.duration.standard,
          }),

          [`& .${navItemClasses.collapseIcon} svg`]: {
            position: "absolute",
            left: `-4px`,
            opacity: 0,
            transition: theme.transitions.create("opacity", {
              duration: theme.transitions.duration.standard,
            }),
          },
          ...navItemDisabledOrLoadingStyles(theme),

          "&:hover": {
            paddingLeft: `calc(2 * ${themeSpacing})`,
            color: palette.common.black,

            [`& .${navItemClasses.collapseIcon} svg`]: {
              opacity: 1,
            },

            ...theme.applyStyles("dark", {
              color: palette.common.white,
            }),
          },
        },
      },
      {
        props: {
          variant: "header",
          orientation: "horizontal",
        },
        style: {
          padding: `${themeSpacing} ${themeSpacing} ${themeSpacing} calc(1.5 * ${themeSpacing})`,
        },
      },
    ],
  };
}

/**
 * for nav item loading
 */
export function navItemContainerLoadingWrapperStyles(
  theme: Theme,
): CSSInterpolation {
  const palette = (theme.vars || theme).palette;

  return {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    height: "100%",
    width: "100%",
    borderRadius: (theme.vars || theme).shape.borderRadius,
    zIndex: 99,
    backgroundColor: varAlpha(palette.common.blackChannel, 0.04),
    opacity: palette.action.disabledOpacity,

    "&::after": {
      background: `linear-gradient(90deg, transparent, ${varAlpha(palette.grey["500Channel"], "32%")}, transparent)`,
    },

    ...theme.applyStyles("dark", {
      backgroundColor: varAlpha(palette.common.whiteChannel, 0.04),
    }),
  };
}
