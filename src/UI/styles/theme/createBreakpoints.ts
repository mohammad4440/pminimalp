"use client";

import { unstable_createBreakpoints } from "@mui/system/createBreakpoints";
import {
  BreakpointOverrides as MuiBreakpointOverrides,
  Breakpoint as MuiBreakpoint,
  Breakpoints as MuiBreakpoints,
  BreakpointsOptions as MuiBreakpointsOptions,
} from "@mui/material/styles";

export interface BreakpointOverrides extends MuiBreakpointOverrides {}
export type Breakpoint = MuiBreakpoint;
export interface Breakpoints extends MuiBreakpoints {}
export interface BreakpointsOptions extends MuiBreakpointsOptions {}

export function createBreakpoints(options: BreakpointsOptions): Breakpoints {
  return unstable_createBreakpoints(options);
}
