"use client";

import { ComponentColorKey } from "../../theme";

declare module "@mui/lab/TimelineDot" {
  interface TimelineDotPropsColorOverrides
    extends Record<Exclude<ComponentColorKey, "default" | "standard">, true> {}
}
