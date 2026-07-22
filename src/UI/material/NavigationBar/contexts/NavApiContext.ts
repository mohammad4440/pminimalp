"use client";

import * as React from "react";
import { UseNavigationBarApiReturnValue } from "../hooks/useNavigationBarApi";

const NavApiContext =
  React.createContext<UseNavigationBarApiReturnValue | null>(null);

if (process.env.NODE_ENV !== "production") {
  NavApiContext.displayName = "NavApiContext";
}

export default NavApiContext;
