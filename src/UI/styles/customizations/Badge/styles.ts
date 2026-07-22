"use client";

import { BadgeProps } from "@mui/material/Badge";
import { Theme } from "../../theme";
import { SxProps } from "../../styled";
import { pxToRem } from "@/UI/utils/font";
import createComponentVariantStyles from "../../createComponentVariantStyles";

export const badgeColorAndVariantStyles =
  createComponentVariantStyles("initial");

export function badgeStatusStyles(
  theme: Theme,
  status: BadgeProps["status"],
): SxProps<Theme> {
  const palette = (theme.vars || theme).palette;

  return {
    minWidth: "auto",
    padding: 0,
    width: pxToRem(10),
    height: pxToRem(10),
    borderRadius: pxToRem(10),
    transform: "unset",
    "&::before, &::after": {
      content: "''",
      borderRadius: "1px",
      backgroundColor: palette.common.white,
    },

    ...(status === "always"
      ? {
          color: palette.grey["800"],
          backgroundColor: palette.warning.main,
          "&:before": {
            width: pxToRem(2),
            height: pxToRem(4),
            transform: "translate(1px, -1px)",
          },
          "&:after": {
            width: pxToRem(2),
            height: pxToRem(4),
            transform: "translate(0px, 1px) rotate(125deg)",
          },
        }
      : status === "online"
        ? {
            color: palette.grey["800"],
            backgroundColor: palette.success.main,
          }
        : status === "busy"
          ? {
              color: palette.grey["800"],
              backgroundColor: palette.error.main,
              "&:before": {
                width: pxToRem(6),
                height: pxToRem(2),
              },
            }
          : status === "offline"
            ? {
                color: palette.grey["800"],
                backgroundColor: palette.action.disabled,
                "&:before": {
                  width: pxToRem(6),
                  height: pxToRem(6),
                  borderRadius: "50%",
                },
              }
            : {}),
  };
}
