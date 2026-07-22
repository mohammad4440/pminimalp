"use client";

import { Components } from "../../components";
import { Theme } from "../../theme";

export const muiTablePaginationCustomization: Components<Theme>["MuiTablePagination"] =
  {
    defaultProps: {
      slotProps: {
        actions: {
          firstButton: { size: "small" },
          lastButton: { size: "small" },
          nextButton: { size: "small" },
          previousButton: { size: "small" },
        },
      },
    },
    styleOverrides: {
      root: {
        width: "100%",
      },
      toolbar: {
        height: 64,
      },
      actions: {
        marginRight: 8,
      },
      selectIcon: {
        right: 4,
        width: 16,
        height: 16,
        top: "calc(50% - 8px)",
      },
    },
  };
