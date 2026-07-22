"use client";

import styled from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import { pxToRem } from "@/UI/utils/font";

/**
 * A styled "h2" element use for `Alert` title in children.
 */
export const AlertTitle = styled("h2")(
  memoTheme(() => ({
    fontSize: pxToRem(17),
    fontWeight: theme.typography.fontWeightSemiBold,
    lineHeight: 1.6,
    letterSpacing: "0.0075em",
  })),
);

/**
 * A styled "span" element use for `Alert` description after `AlertTitle` in children.
 */
export const AlertDescription = styled("span")(
  memoTheme(({ theme }) => ({
    margin: 0,
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: "1rem",
    lineHeight: 1.5,
    letterSpacing: "0.00938em",
  })),
);
