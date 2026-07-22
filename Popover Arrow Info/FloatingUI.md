````tsx
"use client";

import * as React from "react";

import Popover from "@mui/material/Popover";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";

import {
  computePosition,
  autoUpdate,
  offset,
  flip,
  shift,
  arrow,
  Placement,
} from "@floating-ui/dom";


const ARROW_SIZE = 14;

const Arrow = React.forwardRef<HTMLSpanElement>((props, ref) => {
  return (
    <span
      {...props}
      ref={ref}
      style={{
        position: "absolute",
        width: ARROW_SIZE,
        height: ARROW_SIZE,

        background: "white",
        transform: "rotate(45deg)",
        borderLeft: "1px solid rgba(145,158,171,0.2)",
        borderTop: "1px solid rgba(145,158,171,0.2)",
        zIndex: -1,
      }}
    />
  );
});

Arrow.displayName = "Arrow";

interface PopoverWithArrowProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  children: React.ReactNode;
  placement?: Placement;
}

export default function PopoverWithArrow({
  open,
  anchorEl,
  onClose,
  children,
  placement = "bottom",
}: PopoverWithArrowProps) {
  const paperRef = React.useRef<HTMLDivElement>(null);
  const arrowRef = React.useRef<HTMLSpanElement>(null);

  React.useLayoutEffect(() => {
    if (!open || !anchorEl || !paperRef.current || !arrowRef.current) return;

    return autoUpdate(anchorEl, paperRef.current, async () => {
      const { x, y, placement, middlewareData } = await computePosition(
        anchorEl,
        paperRef.current!,
        {
          placement,
          middleware: [
            offset(10),
            flip(),
            shift({
              padding: 8,
            }),
            arrow({
              element: arrowRef.current!,
            }),
          ],
        },
      );

      Object.assign(paperRef.current!.style, {
        left: `${x}px`,
        top: `${y}px`,
      });

      const { x: arrowX, y: arrowY } = middlewareData.arrow || {};
      const side = placement.split("-")[0];

      Object.assign(arrowRef.current!.style, {
        left: arrowX !== undefined ? `${arrowX}px` : "",
        top: arrowY !== undefined ? `${arrowY}px` : "",
        right: "",
        bottom: "",

        transform:
          side === "top"
            ? "rotate(225deg)"
            : side === "bottom"
              ? "rotate(45deg)"
              : side === "left"
                ? "rotate(135deg)"
                : "rotate(-45deg)",
      });
    });
  }, [open, anchorEl, placement]);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      slotProps={{
        paper: {
          ref: paperRef,
          sx: {
            overflow: "visible",
          },
        },
      }}
    >
      <Paper
        sx={{
          position: "relative",
          overflow: "visible",
          p: 2,
        }}
      >
        <Arrow ref={arrowRef} />

        <Box>{children}</Box>
      </Paper>
    </Popover>
  );
}

# Creating a MUI Minimal Style Popover Arrow System with Floating UI

Yes, your thinking is correct. The reason your custom calculation becomes difficult is because you are trying to rebuild what a positioning engine already solves.

MUI Minimal's arrow is not simply:
anchor center - paper left

because the browser has many dynamic changes:

- Popover portal positioning
- transformOrigin
- anchorOrigin
- scroll containers
- zoom
- resize
- viewport collision
- paper size changes after rendering
- fonts loading
- dynamic content height

The first click problem you found:
First open:
anchor: left: 340 width: 40
paper: left: 256.5
After resize:
paper: left: 218

is because MUI Popover calculates the final paper position asynchronously.

Your arrow calculates before Popover finishes its final layout.

That is why resize fixes it.

A positioning engine solves this.

The best solution is using:

- Floating UI
- `autoUpdate`
- `computePosition`
- `offset`
- `arrow`

This is exactly the type of engine used in modern component libraries.

---

# Install

```bash
npm install @floating-ui/react-dom
PopoverWithArrow.tsx
TypeScript
Usage
const [anchor,setAnchor]=
React.useState<HTMLElement|null>(null);

return (

<>

<Button

onClick={(e)=>
setAnchor(e.currentTarget)
}

>

Open

</Button>

<PopoverWithArrow

open={Boolean(anchor)}

anchorEl={anchor}

onClose={()=>
setAnchor(null)
}

placement="top"

>

Hello Minimal Style Arrow

</PopoverWithArrow>

</>

)
Why this works better
Before
Your system:
anchor rect
+
paper rect
=
arrow position
Problem:
Paper rect is not final on first render.
Floating UI system
It does:
anchor
 ↓
calculate middleware
 ↓
detect viewport
 ↓
detect transform
 ↓
detect scroll
 ↓
detect resize
 ↓
update arrow
The important part:
autoUpdate()
It watches:
scroll
resize
layout changes
element movement
So the arrow follows the button exactly.
This is the same architecture used by:
MUI Base components
Radix UI Popover
Headless UI
Floating UI based design systems
Your original idea was correct: the missing part was not CSS. It was a positioning engine.
Your Store Engine idea and this Popover engine are actually similar:
You are building infrastructure.
For RUI, I would create:
packages/

  positioning/

      FloatingManager.ts

      useFloatingPosition.ts

      Arrow.tsx

  components/

      Popover/

      Tooltip/

      Menu/

      Select/
Then every component shares the same positioning core like MUI X does.
````
