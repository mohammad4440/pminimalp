"use client";

import * as React from "react";
import {
  FilterPanelState,
  FilterPanelTrigger,
  FilterPanelTriggerProps,
  GridSlotProps,
  useGridApiContext,
  useGridRootProps,
} from "@mui/x-data-grid";
import { toolbarButtonRendererProps } from "./helpers";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";

export function GridCustomToolbarFilterButton(
  props: GridCustomToolbarFilterButtonProps,
) {
  const { slotProps, ...other } = props;

  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();

  if (rootProps.disableColumnFilter) return null;

  return (
    <rootProps.slots.baseTooltip
      title={apiRef.current.getLocaleText("toolbarFilters")}
      {...slotProps?.tooltip}
    >
      <FilterPanelTrigger
        render={(triggerProps, state) => (
          <rootProps.slots.baseButton
            {...toolbarButtonRendererProps({
              ...triggerProps,
              ...slotProps?.button,
            })}
          >
            <rootProps.slots.baseBadge
              badgeContent={state.filterCount}
              color="error"
              variant="dot"
              {...resolveMaybeFn(slotProps?.badge, state)}
            >
              <rootProps.slots.openFilterButtonIcon />
            </rootProps.slots.baseBadge>
            Filters
          </rootProps.slots.baseButton>
        )}
        {...other}
      />
    </rootProps.slots.baseTooltip>
  );
}

export interface GridCustomToolbarFilterButtonProps
  extends FilterPanelTriggerProps {
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: {
    button?: Partial<GridSlotProps["baseButton"]>;
    tooltip?: Partial<GridSlotProps["baseTooltip"]>;
    badge?:
      | Partial<GridSlotProps["baseBadge"]>
      | ((state: FilterPanelState) => Partial<GridSlotProps["baseBadge"]>);
  };
}
