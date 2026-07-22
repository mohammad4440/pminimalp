"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { pxToRem } from "@/UI/utils/font";
import { accordionSummaryClasses } from "@mui/material/AccordionSummary";
import { accordionClasses } from "@mui/material/Accordion";
import {
  AccordionSummaryIconContainer,
  accordionSummaryIconContainerClasses,
} from "./AccordionSummaryIconContainer";

export const muiAccordionSummaryCustomization: Components<Theme>["MuiAccordionSummary"] =
  {
    defaultProps: {
      expandIcon: <AccordionSummaryIconContainer />,
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const spacing = (theme.vars || theme).spacing;

        return {
          padding: `calc(2 * ${spacing}) ${spacing} calc(2 * ${spacing}) calc(2 * ${spacing})`,

          [`&.${accordionSummaryClasses.expanded}`]: {
            minHeight: "inherit",

            [`& .${accordionSummaryIconContainerClasses.container}`]: {
              transform: "rotate(-180deg)",
            },
            [`& .${accordionSummaryIconContainerClasses.plusIcon}`]: {
              transform: "scale(0.4)",
              opacity: 0,
            },
            [`& .${accordionSummaryIconContainerClasses.minusIcon}`]: {
              transform: "scale(1)",
              opacity: 1,
            },
          },
          [`&.${accordionSummaryClasses.disabled}`]: {
            opacity: (theme.vars || theme).palette.action.disabledOpacity,
          },
        };
      }),
      content: memoTheme(({ theme }) => ({
        margin: 0,
        fontSize: pxToRem(16),
        fontWeight: theme.typography.fontWeightSemiBold,
        fontFamily: theme.typography.fontFamily,

        [`&.${accordionClasses.expanded}`]: {
          margin: "inherit",
        },
      })),
      expandIconWrapper: memoTheme(({ theme }) => {
        return {
          // color: "transparent",
          // transform: "initial",
          // transition: theme.transitions.create("background-image", {
          //   duration: theme.transitions.duration.shortest,
          // }),
          // backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          //   "#000",
          // )}" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg>')`,
          // ...theme.applyStyles("dark", {
          //   backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          //     "#fff",
          //   )}" d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"/></svg>')`,
          // }),
          // [`&.${accordionSummaryClasses.expanded}`]: {
          //   backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          //     "#000",
          //   )}" d="M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1"/></svg>')`,
          //   ...theme.applyStyles("dark", {
          //     backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          //       "#fff",
          //     )}" d="M18 13H6c-.55 0-1-.45-1-1s.45-1 1-1h12c.55 0 1 .45 1 1s-.45 1-1 1"/></svg>')`,
          //   }),
          // },
        };
      }),
    },
  };
