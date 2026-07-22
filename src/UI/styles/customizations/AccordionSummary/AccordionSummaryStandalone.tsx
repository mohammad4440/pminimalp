"use client";

import styled from "../../styled";
import AccordionSummary, {
  accordionSummaryClasses,
  AccordionSummaryTypeMap,
} from "@mui/material/AccordionSummary";
import { memoTheme } from "@/UI/material/utils";
import { pxToRem } from "@/UI/utils/font";
import { ArrowIosDownward } from "@/UI/icons/minimal";
import { ExtendButtonBase } from "@mui/material/ButtonBase";
import React from "react";

const AccordionSummaryStandaloneRoot = styled(AccordionSummary)(
  memoTheme(({ theme }) => {
    const palette = (theme.vars || theme).palette;

    return {
      minHeight: "auto",
      margin: 0,
      borderRadius: 0,

      [`& .${accordionSummaryClasses.expandIconWrapper}`]: {
        backgroundImage: "initial",
        color: palette.grey[900],
        fontSize: pxToRem(20),
        transition: theme.transitions.create("transform", {
          duration: theme.transitions.duration.shortest,
        }),

        "& svg": {
          fontSize: "inherit",
        },

        ...theme.applyStyles("dark", {
          color: palette.common.white,
        }),

        [`&.${accordionSummaryClasses.expanded}`]: {
          backgroundImage: "initial",
        },
      },
    };
  }),
);

export const AccordionSummaryStandalone: ExtendButtonBase<AccordionSummaryTypeMap> =
  React.forwardRef((props, ref) => {
    return (
      <AccordionSummaryStandaloneRoot
        expandIcon={<ArrowIosDownward />}
        {...props}
        ref={ref}
      />
    );
  }) as ExtendButtonBase<AccordionSummaryTypeMap>;
