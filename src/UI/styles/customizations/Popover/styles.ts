"use client";

import { PopoverPlacementType } from "./PopoverWithPlacement";

const arrowCenter = "50%";
const arrowPlacementLeft = "24px";
const arrowPlacementTop = "19.2px";

const arrowPlacementEnd = "8px";
const arrowPlacementBottomRight = "-12px";

export function popoverPaperArrowPlacementStyles(
  placement: PopoverPlacementType,
): React.CSSProperties | undefined {
  switch (placement) {
    case "top-left":
      return {
        top: "0",
        left: arrowPlacementLeft,
      };

    case "top-center":
      return {
        top: "0",
        left: arrowCenter,
      };

    case "top-right":
      return {
        top: "0",
        right: arrowPlacementEnd,
      };

    case "bottom-left":
      return {
        bottom: arrowPlacementBottomRight,
        left: arrowPlacementLeft,
      };

    case "bottom-center":
      return {
        bottom: arrowPlacementBottomRight,
        left: arrowCenter,
      };

    case "bottom-right":
      return {
        bottom: arrowPlacementBottomRight,
        right: arrowPlacementEnd,
      };

    case "left-top":
      return {
        left: "0",
        top: arrowPlacementTop,
      };

    case "left-center":
      return {
        left: "0",
        top: arrowCenter,
      };

    case "left-bottom":
      return {
        left: "0",
        bottom: arrowPlacementEnd,
      };

    case "right-top":
      return {
        right: arrowPlacementBottomRight,
        top: arrowPlacementTop,
      };

    case "right-center":
      return {
        right: arrowPlacementBottomRight,
        top: arrowCenter,
      };

    case "right-bottom":
      return {
        right: arrowPlacementBottomRight,
        bottom: arrowPlacementEnd,
      };
  }
}

export const popoverPlacements: PopoverPlacementType[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
  "left-top",
  "left-center",
  "left-bottom",
  "right-top",
  "right-center",
  "right-bottom",
];
