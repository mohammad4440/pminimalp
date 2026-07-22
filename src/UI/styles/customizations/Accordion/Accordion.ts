"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import { Theme } from "../../theme";
import { accordionClasses } from "@mui/material/Accordion";

/** -------------------- */
export const muiAccordionCustomization: Components<Theme>["MuiAccordion"] = {
  defaultProps: {},
  styleOverrides: {
    root: memoTheme(({ theme }) => {
      const palette = (theme.vars || theme).palette;
      const radius = (theme.vars || theme).shape.borderRadius;

      return {
        boxShadow: "none",
        backgroundImage: "none",
        overflowAnchor: "none",
        borderRadius: radius,
        backgroundColor: "transparent",

        [`&.${accordionClasses.disabled}`]: {
          backgroundColor: "transparent",
        },

        "&:first-of-type": {
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
        },
        "&:last-of-type": {
          borderBottomLeftRadius: radius,
          borderBottomRightRadius: radius,
        },
        "&:before": {
          backgroundColor: palette.shared.paperOutlined,
        },

        variants: [
          {
            props: {
              disableGutters: false,
            },
            style: {
              [`&.${accordionClasses.expanded}`]: {
                backgroundColor: palette.background.paper,
                boxShadow: (theme.vars || theme).customShadows.z8,
              },
            },
          },
          {
            props: {
              disableGutters: true,
            },
            style: {
              [`&.${accordionClasses.expanded}`]: {
                "&::before": {
                  opacity: 1,
                },
              },
            },
          },
        ],
      };
    }),
  },
};
