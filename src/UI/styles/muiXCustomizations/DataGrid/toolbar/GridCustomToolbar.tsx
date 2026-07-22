"use client";

import * as React from "react";
import styled from "@/UI/styles/styled";
import composeClasses from "@/UI/utils/composeClasses";
import { useGridRootProps, getDataGridUtilityClass } from "@mui/x-data-grid";
import { Toolbar } from "@mui/x-data-grid/components";
import {
  DataGridProcessedProps,
  GridToolbarProps,
  vars,
} from "@mui/x-data-grid/internals";
import { GridCustomToolbarQuickFilter } from "./GridCustomToolbarQuickFilter";
import { memoTheme } from "@/UI/material/utils";
/** buttons */
import {
  GridCustomToolbarColumnsButton,
  GridCustomToolbarColumnsButtonProps,
} from "./GridCustomToolbarColumnsButton";
import {
  GridCustomToolbarFilterButton,
  GridCustomToolbarFilterButtonProps,
} from "./GridCustomToolbarFilterButton";
import {
  GridCustomToolbarExportButton,
  GridCustomToolbarExportButtonProps,
} from "./GridCustomToolbarExportButton";
import {
  GridCustomToolbarSettingsButton,
  GridCustomToolbarSettingsButtonProps,
} from "./GridCustomToolbarSettingsButton";
import { GridSlotProps } from "@mui/x-data-grid";

const useUtilityClasses = (ownerState: DataGridProcessedProps) => {
  const { classes } = ownerState;
  const slots = {
    divider: ["toolbarDivider"],
    label: ["toolbarLabel"],
  };
  return composeClasses(slots, getDataGridUtilityClass, classes);
};

const GridToolbarContent = styled("div")(
  memoTheme(({ theme }) => ({
    width: "100%",
    display: "flex",
    flexFlow: "column wrap",
    gap: `calc(2 * ${(theme.vars || theme).spacing})`,

    [theme.breakpoints.up("md")]: {
      alignItems: "center",
      flexDirection: "row",
    },
  })),
);

/**
 * The toolbar actions container
 */
export const GridCustomToolbarActionsContainer = styled("div")(
  memoTheme(({ theme }) => ({
    flexGrow: 1,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "flex-end",
    columnGap: `calc(0.75 * ${(theme.vars || theme).spacing})`,
    rowGap: (theme.vars || theme).spacing,
  })),
);

const ToolbarLabel = styled("span", {
  name: "MuiDataGrid",
  slot: "ToolbarLabel",
})(
  memoTheme(() => ({
    flex: 1,
    font: vars.typography.font.large,
    fontWeight: vars.typography.fontWeight.medium,
    margin: vars.spacing(0, 0.5),
    textOverflow: "ellipsis",
    overflow: "hidden",
    whiteSpace: "nowrap",
  })),
);

export function GridToolbarLabel(props: React.HTMLAttributes<HTMLSpanElement>) {
  const rootProps = useGridRootProps();
  const classes = useUtilityClasses(rootProps);

  return <ToolbarLabel className={classes.label} {...props} />;
}

export function GridCustomToolbar(props: GridCustomToolbarProps) {
  const {
    showQuickFilter = true,
    quickFilterProps,
    additionalItemsStart,
    additionalActionsStart,
    additionalItemsEnd,
    additionalActionsEnd,
    slotProps,
  } = props;

  const rootProps = useGridRootProps();

  return (
    <Toolbar {...rootProps.slotProps?.toolbar}>
      <GridToolbarContent>
        {additionalItemsStart}

        {showQuickFilter && (
          <GridCustomToolbarQuickFilter {...quickFilterProps} />
        )}

        {rootProps.label && (
          <GridToolbarLabel>{rootProps.label}</GridToolbarLabel>
        )}

        <GridCustomToolbarActionsContainer>
          {additionalActionsStart}
          <GridCustomToolbarColumnsButton {...slotProps?.columnsButton} />
          <GridCustomToolbarFilterButton {...slotProps?.filterButton} />

          <GridCustomToolbarExportButton {...slotProps?.exportButton} />
          <GridCustomToolbarSettingsButton {...slotProps?.settingsButton} />
          {additionalActionsEnd}
        </GridCustomToolbarActionsContainer>

        {additionalItemsEnd}
      </GridToolbarContent>
    </Toolbar>
  );
}

export interface GridCustomToolbarProps
  extends Omit<GridToolbarProps, "slotProps"> {
  /**
   * Defines items at the start of toolbar.
   */
  additionalItemsStart?: React.ReactNode;
  /**
   * Defines actions buttons at the start of `GridCustomToolbarActionsContainer`.
   */
  additionalActionsStart?: React.ReactNode;
  /**
   * Defines items at the end of toolbar.
   */
  additionalItemsEnd?: React.ReactNode;
  /**
   * Defines actions buttons at the end of `GridCustomToolbarActionsContainer`.
   */
  additionalActionsEnd?: React.ReactNode;
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: {
    /**
     * @deprecated use other slotProps here instead for button.
     */
    button?: Partial<GridSlotProps["baseButton"]>;
    /**
     * @deprecated use other slotProps here instead for tooltip.
     */
    tooltip?: Partial<GridSlotProps["baseTooltip"]>;
    columnsButton?: GridCustomToolbarColumnsButtonProps;
    filterButton?: GridCustomToolbarFilterButtonProps;
    exportButton?: GridCustomToolbarExportButtonProps;
    settingsButton?: GridCustomToolbarSettingsButtonProps;
  };
}
