"use client";

import * as React from "react";
import Popover, {
  PopoverPaper,
  type PopoverProps,
} from "@mui/material/Popover";
import Box from "@mui/material/Box";
import shouldForwardProp from "../../shouldForwardProp";
import styled, { SxProps } from "../../styled";
import { memoTheme } from "@/UI/material/utils";
import { varAlpha } from "../../colorManipulator";

type Placement =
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

const ARROW_SIZE = 14;
const ARROW_HALF = ARROW_SIZE / 2;

function resolveAnchorEl(anchorEl: PopoverProps["anchorEl"]) {
  return typeof anchorEl === "function" ? anchorEl() : anchorEl;
}

function getPopoverOrigins(
  placement: Placement,
): Pick<PopoverProps, "anchorOrigin" | "transformOrigin"> {
  const [side, align] = placement.split("-") as [string, string];

  if (side === "top") {
    return {
      anchorOrigin: { vertical: "top", horizontal: align as any },
      transformOrigin: { vertical: "bottom", horizontal: align as any },
    };
  }

  if (side === "bottom") {
    return {
      anchorOrigin: { vertical: "bottom", horizontal: align as any },
      transformOrigin: { vertical: "top", horizontal: align as any },
    };
  }

  if (side === "left") {
    return {
      anchorOrigin: { vertical: align as any, horizontal: "left" },
      transformOrigin: { vertical: align as any, horizontal: "right" },
    };
  }

  return {
    anchorOrigin: { vertical: align as any, horizontal: "right" },
    transformOrigin: { vertical: align as any, horizontal: "left" },
  };
}

export const createPopoverOriginsFromPlacement = (
  placement: Placement = "bottom-center",
): Required<Pick<PopoverProps, "anchorOrigin" | "transformOrigin">> => {
  type Result = Required<
    Pick<PopoverProps, "anchorOrigin" | "transformOrigin">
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

const PopoverPlacementArrowRoot = styled("span", {
  shouldForwardProp: (prop) =>
    shouldForwardProp<MinimalArrowPopoverProps>(prop, ["anchorEl"]),
})<
  Pick<MinimalArrowPopoverProps, "placement"> & {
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

type ArrowPaperProps = React.FC<
  NonNullable<PopoverProps["slotProps"]>["paper"]
> & {
  arrowStyle?: SxProps;
  paperNodeRef?: React.MutableRefObject<HTMLDivElement | null>;
};

const ArrowPaper = ({
  arrowStyle,
  paperNodeRef,
  ref,
  children,
  ...props
}: ArrowPaperProps) => {
  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      paperNodeRef!.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref && "current" in ref) {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [paperNodeRef, ref],
  );

  return (
    <PopoverPaper {...props} ref={setRef}>
      <PopoverPlacementArrowRoot sx={arrowStyle} />
      {children}
    </PopoverPaper>
  );
};

export type MinimalArrowPopoverProps = PopoverProps & {
  placement?: Placement;
};

export default function MinimalArrowPopover({
  placement = "top-left",
  anchorEl,
  open,
  children,
  slots,
  slotProps,
  ...props
}: MinimalArrowPopoverProps) {
  const paperNodeRef = React.useRef<HTMLDivElement | null>(null);
  const [arrowStyle, setArrowStyle] = React.useState<React.CSSProperties>({});

  const updateArrowPosition = React.useCallback(() => {
    const anchorNode = resolveAnchorEl(anchorEl);
    const paperNode = paperNodeRef.current;

    if (!anchorNode || !paperNode) return;
    if (!("getBoundingClientRect" in anchorNode)) return;

    const anchorRect = anchorNode.getBoundingClientRect();
    const paperRect = paperNode.getBoundingClientRect();

    const anchorCenterX = anchorRect.left + anchorRect.width / 2;
    const anchorCenterY = anchorRect.top + anchorRect.height / 2;

    // Default: center on the anchor center.
    const left = anchorCenterX - paperRect.left - ARROW_HALF;
    const top = anchorCenterY - paperRect.top - ARROW_HALF;

    // Put the arrow on the edge that faces the anchor.
    // if (placement.startsWith("top")) {
    //   // top = paperRect.height - ARROW_HALF;
    //   top = 0;
    // } else if (placement.startsWith("bottom")) {
    //   top = -ARROW_HALF;
    // } else if (placement.startsWith("left")) {
    //   left = paperRect.width - ARROW_HALF;
    // } else if (placement.startsWith("right")) {
    //   left = -ARROW_HALF;
    // }
    const placementSide = placement.split("-")[0];

    if (placementSide === "top") {
      setArrowStyle({
        rotate: "135deg",
        translate: "0 -48%",
        top: 0,
        left,
      });
    } else if (placementSide === "bottom") {
      setArrowStyle({
        rotate: "-45deg",
        translate: "0 48%",
        bottom: 0,
        left,
      });
    } else if (placementSide === "left") {
      setArrowStyle({
        rotate: "45deg",
        translate: "-48% 0",
        left: 0,
        top,
      });
    } else {
      setArrowStyle({
        rotate: "225deg",
        translate: "48% 0",
        right: 0,
        top,
      });
    }
  }, [anchorEl, placement]);

  React.useLayoutEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(updateArrowPosition);
    return () => cancelAnimationFrame(id);
  }, [open, updateArrowPosition]);

  React.useEffect(() => {
    if (!open) return;

    const onChange = () => updateArrowPosition();

    window.addEventListener("resize", onChange);
    window.addEventListener("scroll", onChange, true);

    return () => {
      window.removeEventListener("resize", onChange);
      window.removeEventListener("scroll", onChange, true);
    };
  }, [open, updateArrowPosition]);

  return (
    <Popover
      {...props}
      open={open}
      anchorEl={anchorEl}
      {...createPopoverOriginsFromPlacement(placement)}
      slots={{
        ...slots,
        paper: ArrowPaper,
      }}
      slotProps={{
        ...slotProps,
        paper: {
          ...(slotProps?.paper as object),
          arrowStyle,
          paperNodeRef,
        } as any,
      }}
    >
      {children}
    </Popover>
  );
}
