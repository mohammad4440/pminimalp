"use client";

import { Components } from "../../components";
import { setComponentVariantClasses, Theme } from "../../theme";
import {
  paginationClasses,
  getPaginationUtilityClass,
} from "@mui/material/Pagination";
import {
  PaginationItemOverrideColors,
  PaginationItemOverrideVariants,
  PaginationItemOverrideClassesVariants,
  paginationItemVariants,
} from "../PaginationItem";

setComponentVariantClasses(
  paginationClasses,
  getPaginationUtilityClass,
  false,
  paginationItemVariants,
);

export const muiPaginationCustomization: Components<Theme>["MuiPagination"] = {
  defaultProps: {
    color: "standard",
  },
  styleOverrides: {
    ul: {
      padding: "2px",
    },
  },
};

declare module "@mui/material/Pagination" {
  interface PaginationPropsColorOverrides
    extends PaginationItemOverrideColors {}
  interface PaginationPropsVariantOverrides
    extends PaginationItemOverrideVariants {}
  interface PaginationClasses extends PaginationItemOverrideClassesVariants {}
}
