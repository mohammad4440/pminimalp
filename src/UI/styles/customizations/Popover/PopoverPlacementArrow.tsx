"use client";

import * as React from "react";
import styled from "../../styled";
import {
  memoTheme,
  OverridableStringUnion,
  SlotProps,
} from "@/UI/material/utils";
import { varAlpha } from "../../colorManipulator";
import { PopoverPlacementType } from "./PopoverWithPlacement";
import { PopoverProps } from "@mui/material/Popover";
import shouldForwardProp from "../../shouldForwardProp";
import { VirtualElement } from "@popperjs/core";

const ARROW_SIZE = 14;
const ARROW_HALF = ARROW_SIZE / 2;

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

function resolveAnchorEl(
  anchorEl: PopoverProps["anchorEl"],
): VirtualElement & VisualViewport {
  return (typeof anchorEl === "function"
    ? anchorEl()
    : anchorEl) as unknown as VirtualElement & VisualViewport;
}

const PopoverPlacementArrowRoot = styled("span", {
  shouldForwardProp: (prop) =>
    shouldForwardProp<PopoverPlacementArrowProps>(prop, ["anchorEl"]),
})<
  Pick<PopoverPlacementArrowProps, "placement"> & {
    // arrowPosition: ArrowPosition;
  }
>(
  memoTheme(({ theme }) => {
    const palette = (theme.vars || theme).palette;

    return {
      width: ARROW_SIZE,
      height: ARROW_SIZE,
      position: "absolute",
      borderBottomLeftRadius: 3.5,
      borderBottomRightRadius: 0,
      clipPath: "polygon(0% 0%, 100% 100%, 0% 100%)",
      //   backgroundColor: palette.background.paper,
      backgroundColor: "red",
      border: `1px solid ${varAlpha(palette.grey["500Channel"], "12%")}`,
      backgroundRepeat: "no-repeat",
      backgroundSize: "42px 42px",
    };
  }),
);

export function PopoverPlacementArrow({
  placement = "bottom-center",
  component,
  open = false,
  anchorEl,
  paperRef,
  ...props
}: PopoverPlacementArrowProps) {
  const arrowRef = React.useRef<HTMLSpanElement>(null);
  const resolvedAnchor = resolveAnchorEl(anchorEl);

  function updateArrow() {
    if (!resolvedAnchor || !paperRef.current || !arrowRef.current) {
      return;
    }

    const anchor = resolvedAnchor.getBoundingClientRect();
    const paper = paperRef.current.getBoundingClientRect();
    const arrow = arrowRef.current;

    const anchorCenterX = anchor.left + anchor.width / 2 - ARROW_HALF;
    const anchorCenterY = anchor.top + anchor.height / 2 - ARROW_HALF;

    const paperLeft = paper.left;
    const paperTop = paper.top;

    const placementSide = placement.split("-")[0];

    if (placementSide === "top") {
      arrow.style.top = "0px";
      arrow.style.left = `${anchorCenterX - paperLeft}px`;
      arrow.style.rotate = "135deg";
      arrow.style.translate = "0 -48%";
    } else if (placementSide === "bottom") {
      arrow.style.bottom = "0px";
      arrow.style.left = `${anchorCenterX - paperLeft}px`;
      arrow.style.rotate = "-45deg";
      arrow.style.translate = "0 48%";
    } else if (placementSide === "left") {
      arrow.style.left = "0px";
      arrow.style.top = `${anchorCenterY - paperTop}px`;
      arrow.style.rotate = "45deg";
      arrow.style.translate = "-48% 0";
    } else {
      arrow.style.right = "0px";
      arrow.style.top = `${anchorCenterY - paperTop}px`;
      arrow.style.rotate = "225deg";
      arrow.style.translate = "48% 0";
    }
  }

  React.useLayoutEffect(() => {
    if (!open) {
      return;
    }

    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => updateArrow());
    };

    update();

    window.addEventListener("resize", update, true);
    window.addEventListener("scroll", update, true);

    const resizeObserver = new ResizeObserver(update);

    if (resolvedAnchor && paperRef.current) {
      resizeObserver.observe(resolvedAnchor as unknown as Element);
      resizeObserver.observe(paperRef.current);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();

      window.removeEventListener("resize", update, true);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, anchorEl, paperRef, placement]);

  return (
    <PopoverPlacementArrowRoot
      {...props}
      ref={arrowRef}
      as={component}
      placement={placement}
      // arrowPosition={arrowPosition}
      // sx={{
      //   top: 0,
      //   rotate: "135deg",
      //   translate: "0px -48%",
      // }}
    />
  );
}

type ArrowPosition = {
  top: number;
  left: number;
};

export interface PopoverPlacementArrowPropsOverrides {}
export interface PopoverPlacementArrowProps
  extends SlotProps<"span">,
    Pick<PopoverProps, "open" | "anchorEl" | "component"> {
  /**
   * Popover placement, Defines the popover placement with popover arrow.
   *
   * This will auto define the `anchorOrigin` and `transformOrigin` props for Popover component.
   *
   * @default 'bottom-center'
   */
  placement?: OverridableStringUnion<
    PopoverPlacementType,
    PopoverPlacementArrowPropsOverrides
  >;
  paperRef: React.RefObject<HTMLDivElement | null>;
}
