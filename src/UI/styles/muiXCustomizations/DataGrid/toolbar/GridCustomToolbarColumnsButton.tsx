"use client";

import * as React from "react";
import {
  ColumnsPanelTrigger,
  ColumnsPanelTriggerProps,
  GridSlotProps,
  useGridApiContext,
  useGridRootProps,
} from "@mui/x-data-grid";
import { toolbarButtonRendererProps } from "./helpers";

export function GridCustomToolbarColumnsButton(
  props: GridCustomToolbarColumnsButtonProps,
) {
  const { slotProps, ...other } = props;

  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();

  if (rootProps.disableColumnSelector) return null;

  return (
    <rootProps.slots.baseTooltip
      title={apiRef.current.getLocaleText("toolbarColumns")}
      {...slotProps?.tooltip}
    >
      <ColumnsPanelTrigger
        render={(triggerProps) => (
          <rootProps.slots.baseButton
            {...toolbarButtonRendererProps({
              ...triggerProps,
              ...slotProps?.button,
            })}
          />
        )}
        {...other}
      >
        <rootProps.slots.columnSelectorIcon />
        Columns
      </ColumnsPanelTrigger>
    </rootProps.slots.baseTooltip>
  );
}

export interface GridCustomToolbarColumnsButtonProps
  extends ColumnsPanelTriggerProps {
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: {
    button?: Partial<GridSlotProps["baseButton"]>;
    tooltip?: Partial<GridSlotProps["baseTooltip"]>;
  };
}
