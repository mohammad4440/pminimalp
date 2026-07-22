"use client";

import styled from "../../styled";
import { memoTheme, OverridableStringUnion } from "@/UI/material/utils";
import { popoverPaperArrowPlacementStyles, popoverPlacements } from "./styles";
import Popover, { PopoverProps, PopoverPaper } from "@mui/material/Popover";
import React from "react";

type PopoverWithPlacementPaperProps = NonNullable<
  PopoverProps["slotProps"]
>["paper"] &
  Pick<PopoverWithPlacementProps, "placement">;

export const PopoverWithPlacementPaper = styled(PopoverPaper)(
  memoTheme(() => ({
    "&:before": {
      content: '""',
      display: "block",
      position: "absolute",
      width: "13px",
      height: "13px",
      backgroundColor: "inherit",
      transform: "translate(-50%, -50%) rotate(45deg)",
      zIndex: 1500,
    },

    variants: [
      ...popoverPlacements.map((placement) => {
        return {
          props: {
            placement,
          },
          style: {
            "&:before": popoverPaperArrowPlacementStyles(placement),
            ...(placement.endsWith("left")
              ? {
                  marginLeft: "-5px",
                }
              : placement.endsWith("right")
                ? {
                    marginRight: "-5px",
                  }
                : {}),
          },
        };
      }),
    ],
  })),
) as React.FC<PopoverWithPlacementPaperProps>;

export const createPopoverOriginsFromPlacement = (
  placement: PopoverWithPlacementProps["placement"] = "bottom-center",
): Required<
  Pick<PopoverWithPlacementProps, "anchorOrigin" | "transformOrigin">
> => {
  type Result = Required<
    Pick<PopoverWithPlacementProps, "anchorOrigin" | "transformOrigin">
  >;
  const splitPlacement = placement.split("-");

  const isTopOrBottom =
    splitPlacement[0] === "top" || splitPlacement[0] === "bottom";

  if (isTopOrBottom) {
    return {
      anchorOrigin: {
        vertical: splitPlacement[0] === "top" ? "bottom" : "top",
        horizontal: splitPlacement[1],
      },
      transformOrigin: {
        vertical: splitPlacement[0],
        horizontal: splitPlacement[1],
      },
    } as Result;
  }

  return {
    anchorOrigin: {
      vertical: splitPlacement[1],
      horizontal: splitPlacement[0] === "left" ? "right" : "left",
    },
    transformOrigin: {
      vertical: splitPlacement[1],
      horizontal: splitPlacement[0],
    },
  } as Result;
};

export const PopoverWithPlacement = ({
  placement = "bottom-center",
  ...props
}: PopoverWithPlacementProps) => {
  const placementWithOriginsProps = {
    placement,
    ...createPopoverOriginsFromPlacement(placement),
  };

  return (
    <Popover
      {...placementWithOriginsProps}
      {...props}
      slots={{
        paper: PopoverWithPlacementPaper,
        ...props?.slots,
      }}
    />
  );
};

export type PopoverPlacementType =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right"
  | "left-top"
  | "left-center"
  | "left-bottom"
  | "right-top"
  | "right-center"
  | "right-bottom";
export interface PopoverWithPlacementPropsOverrides {}
export interface PopoverWithPlacementProps extends PopoverProps {
  /**
   * Popover placement, Defines the popover placement with popover arrow.
   *
   * This will auto define the `anchorOrigin` and `transformOrigin` props for Popover component.
   *
   * @default 'bottom-center'
   */
  placement?: OverridableStringUnion<
    PopoverPlacementType,
    PopoverWithPlacementPropsOverrides
  >;
}
