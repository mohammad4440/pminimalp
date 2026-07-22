# Excellent. Now we can build this like MUI X.

I won't make another demo.

We are going to build a **real component**.

Not

```
Arrow.tsx
```

No.

A complete engine.

---

# Folder

```
PopoverWithArrow/

    PopoverWithArrow.tsx

    PopoverWithArrowPaper.tsx

    PopoverWithArrowArrow.tsx

    hooks/
        usePopoverArrow.ts

    utils/
        calculateArrowPosition.ts

    PopoverWithArrow.types.ts
```

---

# PART 1

Today we build

```
PopoverWithArrow.tsx
```

and

```
PopoverWithArrowPaper.tsx
```

The arrow engine comes in Part 2.

---

# PopoverWithArrow.tsx

```tsx
"use client";

import * as React from "react";
import MuiPopover, {
    PopoverProps,
} from "@mui/material/Popover";

import { PopoverWithArrowPaper } from "./PopoverWithArrowPaper";

export interface PopoverWithArrowProps extends PopoverProps {

    arrow?: boolean;

}

export default function PopoverWithArrow({

    arrow = true,

    slotProps,

    slots,

    TransitionProps,

    ...props

}: PopoverWithArrowProps) {

    const paperRef = React.useRef<HTMLDivElement>(null);

    const [paperReady, setPaperReady] = React.useState(false);

    return (

        <MuiPopover

            {...props}

            slots={{
                paper: PopoverWithArrowPaper,
                ...slots,
            }}

            slotProps={{
                ...slotProps,

                paper: {

                    ref: paperRef,

                    arrow,

                    ...(slotProps?.paper as object),

                },

            }}

            TransitionProps={{

                ...TransitionProps,

                onEntered(node, isAppearing) {

                    setPaperReady(true);

                    TransitionProps?.onEntered?.(

                        node,

                        isAppearing,

                    );

                },

                onExit(node) {

                    setPaperReady(false);

                    TransitionProps?.onExit?.(

                        node,

                    );

                },

            }}

        />

    );

}
```

Notice something.

We are NOT calculating

```
getBoundingClientRect()
```

here.

We only know

```
Paper finished entering
```

Exactly where your previous implementation failed.

---

# Why use onEntered?

Timeline

```
Click

↓

Portal

↓

Grow

↓

Paper

↓

Position

↓

Animation

↓

onEntered()

↓

Arrow Calculation
```

This guarantees

Paper has its FINAL rect.

---

# PopoverWithArrowPaper.tsx

```tsx
"use client";

import * as React from "react";

import Paper, {

    PaperProps,

} from "@mui/material/Paper";

import styled from "../../styled";

import { memoTheme } from "@/UI/material/utils";

import { PopoverWithArrowArrow } from "./PopoverWithArrowArrow";

export interface PopoverWithArrowPaperProps

    extends PaperProps {

    arrow?: boolean;

}

const Root = styled(Paper)(

    memoTheme({

        position: "relative",

        overflow: "visible",

    }),

);

const PopoverWithArrowPaper =

React.forwardRef<

HTMLDivElement,

PopoverWithArrowPaperProps

>(function PopoverWithArrowPaper(

{

    children,

    arrow,

    ...props

},

ref,

){

    return (

        <Root

            {...props}

            ref={ref}

        >

            {arrow && (

                <PopoverWithArrowArrow />

            )}

            {children}

        </Root>

    );

});

export {

PopoverWithArrowPaper

};
```

Notice

Arrow is INSIDE Paper.

Exactly like Minimal.

```
Paper

├── Arrow

└── Children
```

---

# Why overflow visible?

Otherwise

```
Arrow

↓

outside Paper

↓

gets clipped
```

Exactly why Tooltip uses

```
overflow:visible
```

---

# Important

Arrow has NO position yet.

We intentionally leave it

```
top:0

left:0
```

for now.

Because

Part 2

will create

```
usePopoverArrow()
```

which returns

```
{

left,

top,

rotate,

translate

}
```

---

# Why this architecture?

Instead of

```
Arrow

↓

measures DOM

↓

mutates DOM
```

we'll have

```
Popover

↓

Transition

↓

Hook

↓

Arrow Position

↓

Arrow Component
```

Exactly how MUI likes to structure reusable components.

---

## Next (Part 2)

We'll build the heart of the system:

- `PopoverWithArrowArrow.tsx`
- `usePopoverArrow.ts`
- `calculateArrowPosition.ts`

This is where we'll calculate the arrow position after `onEntered`, keep it synchronized, and make it follow the anchor correctly.