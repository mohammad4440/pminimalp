"use client";

import * as React from "react";
import {
  getDataGridUtilityClass,
  QuickFilter,
  QuickFilterClear,
  QuickFilterControl,
  useGridApiContext,
  useGridRootProps,
  GridToolbarQuickFilterProps,
} from "@mui/x-data-grid";
import { DataGridProcessedProps } from "@mui/x-data-grid/internals";
import composeClasses from "@/UI/utils/composeClasses";
import styled from "@/UI/styles/styled";
import { memoTheme } from "@/UI/material/utils";
import { Box } from "@mui/material";

const useUtilityClasses = (ownerState: OwnerState) => {
  const { classes } = ownerState;
  const slots = {
    root: ["toolbarQuickFilter"],
    trigger: ["toolbarQuickFilterTrigger"],
    control: ["toolbarQuickFilterControl"],
  };
  return composeClasses(slots, getDataGridUtilityClass, classes);
};

const GridQuickFilterRoot = styled("div")(
  memoTheme(({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    gap: `calc(2 * ${(theme.vars || theme).spacing})`,

    [theme.breakpoints.up("md")]: {
      flexDirection: "row",
    },
  })),
);

export function GridCustomToolbarQuickFilter(
  props: GridToolbarQuickFilterProps,
) {
  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();
  const ownerState: OwnerState = {
    classes: rootProps.classes,
    expanded: false,
  };
  const classes = useUtilityClasses(ownerState);

  const {
    quickFilterParser,
    quickFilterFormatter,
    debounceMs,
    className,
    slotProps,
    ...other
  } = props;

  return (
    <GridQuickFilterRoot>
      <Box
        width={"100%"}
        sx={(theme) => ({
          [theme.breakpoints.up("md")]: {
            minWidth: 260,
          },
        })}
      >
        <QuickFilter
          parser={quickFilterParser}
          formatter={quickFilterFormatter}
          debounceMs={debounceMs}
          expanded
          render={() => {
            return (
              <QuickFilterControl
                fullWidth
                render={(props) => {
                  const {
                    ref,
                    slotProps: controlSlotProps,
                    ...controlProps
                  } = props;

                  return (
                    <rootProps.slots.baseTextField
                      className={classes.control}
                      inputRef={ref}
                      aria-label={apiRef.current.getLocaleText(
                        "toolbarQuickFilterLabel",
                      )}
                      placeholder={apiRef.current.getLocaleText(
                        "toolbarQuickFilterPlaceholder",
                      )}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <rootProps.slots.quickFilterIcon fontSize="small" />
                          ),
                          endAdornment: controlProps.value ? (
                            <QuickFilterClear
                              render={
                                <rootProps.slots.baseIconButton
                                  size={"small"}
                                  edge={"end"}
                                  aria-label={apiRef.current.getLocaleText(
                                    "toolbarQuickFilterDeleteIconLabel",
                                  )}
                                >
                                  <rootProps.slots.quickFilterClearIcon fontSize="small" />
                                </rootProps.slots.baseIconButton>
                              }
                            />
                          ) : null,
                          ...controlSlotProps?.input,
                        },
                        ...controlSlotProps,
                      }}
                      {...controlProps}
                      {...rootProps.slotProps?.baseTextField}
                      {...slotProps?.root}
                      {...other}
                    />
                  );
                }}
              />
            );
          }}
        />
      </Box>
    </GridQuickFilterRoot>
  );
}

interface OwnerState {
  classes: DataGridProcessedProps["classes"];
  expanded: boolean;
}
