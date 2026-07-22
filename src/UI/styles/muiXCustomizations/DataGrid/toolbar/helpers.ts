"use strict";

import { SlotProps } from "@/UI/material/utils";
import combineSxProps from "@/UI/utils/combineSxProps";
import { GridSlotProps } from "@mui/x-data-grid";

export const toolbarButtonRendererProps = (
  triggerProps: SlotProps<"button"> = {},
) =>
  ({
    size: "small",
    ...triggerProps,
    sx: combineSxProps(
      {
        [`& svg`]: {
          width: 18,
          height: 18,
        },
      },
      triggerProps?.sx,
    ),
  }) as GridSlotProps["baseButton"];
