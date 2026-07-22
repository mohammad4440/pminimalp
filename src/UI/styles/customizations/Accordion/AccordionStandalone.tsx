"use client";

import { memoTheme } from "@/UI/material/utils";
import styled from "../../styled";
import Accordion, {
  accordionClasses,
  AccordionTypeMap,
} from "@mui/material/Accordion";
import { varAlpha } from "../../colorManipulator";
import { OverridableComponent } from "@/UI/material/OverridableComponent";
import { accordionSummaryClasses } from "@mui/material/AccordionSummary";
import { accordionDetailsClasses } from "@mui/material/AccordionDetails";

/**
 * A styled Accordion component with custom styles.
 */
export const AccordionStandalone = styled(Accordion)(
  memoTheme(({ theme }) => {
    const palette = (theme.vars || theme).palette;
    const radius = (theme.vars || theme).shape.borderRadius;
    const spacing = (theme.vars || theme).spacing;

    return {
      backgroundColor: varAlpha(palette.grey["500Channel"], "8%"),
      borderRadius: `calc(2 * ${radius})`,
      borderWidth: "initial",
      borderStyle: "initial",
      borderColor: "initial",

      "&:hover": {
        backgroundColor: varAlpha(palette.grey["500Channel"], "12%"),
      },

      [`&.${accordionClasses.disabled}`]: {
        backgroundColor: varAlpha(palette.grey["500Channel"], "8%"),
      },

      "&:first-of-type": {
        marginTop: 0,
        borderRadius: `calc(2 * ${radius})`,
      },
      "&:last-of-type": {
        borderRadius: `calc(2 * ${radius})`,
      },
      "&:before": {
        opacity: 0,
      },

      [`& .${accordionSummaryClasses.root}`]: {
        paddingLeft: 0,
        paddingRight: 0,
      },
      [`& .${accordionDetailsClasses.root}`]: {
        paddingLeft: 0,
        paddingRight: 0,
      },

      [`&.${accordionClasses.expanded}`]: {
        margin: 0,
        backgroundColor: varAlpha(palette.grey["500Channel"], "16%"),
        boxShadow: "none",
      },

      variants: [
        {
          props: {
            disableGutters: false,
          },
          style: {
            paddingTop: spacing,
            paddingBottom: spacing,
            paddingLeft: `calc(2 * ${spacing})`,
            paddingRight: `calc(2 * ${spacing})`,
          },
        },
        {
          props: {
            disableGutters: true,
          },
          style: {
            [`&.${accordionClasses.expanded}`]: {
              "& + &": {
                "&::before": {
                  display: "block",
                },
              },
            },
          },
        },
      ],
    };
  }),
) as OverridableComponent<AccordionTypeMap>;
