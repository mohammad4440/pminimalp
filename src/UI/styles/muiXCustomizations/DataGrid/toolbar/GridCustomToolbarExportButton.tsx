"use client";

import * as React from "react";
import useId from "@/UI/utils/useId";
import { GridToolbarProps } from "@mui/x-data-grid/internals";
import {
  ExportCsv,
  ExportPrint,
  GridMenu,
  GridToolbarExportProps,
  useGridApiContext,
  useGridRootProps,
} from "@mui/x-data-grid";
import { toolbarButtonRendererProps } from "./helpers";
import combineSxProps from "@/UI/utils/combineSxProps";
import { listItemTextClasses } from "@mui/material/ListItemText";
import { menuItemClasses } from "@mui/material/MenuItem";

export function GridCustomToolbarExportButton(
  props: GridCustomToolbarExportButtonProps,
) {
  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();
  const {
    csvOptions,
    printOptions,
    additionalExportMenuItems,
    disableExportSelector = false,
    slotProps,
  } = props;

  const [exportMenuOpen, setExportMenuOpen] = React.useState(false);

  const exportMenuTriggerRef = React.useRef(null);
  const exportMenuId = useId();

  const closeExportMenu = () => setExportMenuOpen(false);

  if (disableExportSelector) return null;

  return (
    <>
      <rootProps.slots.baseTooltip
        title={apiRef.current.getLocaleText("toolbarExport")}
        {...slotProps?.tooltip}
      >
        <rootProps.slots.baseButton
          ref={exportMenuTriggerRef}
          id="settings-menu-trigger"
          aria-controls="settings-menu"
          aria-haspopup={true}
          aria-expanded={exportMenuOpen ? "true" : undefined}
          aria-label="Settings"
          onClick={() => setExportMenuOpen(!exportMenuOpen)}
          {...toolbarButtonRendererProps({
            ...rootProps.slotProps?.baseButton,
            ...slotProps?.button,
          })}
        >
          <rootProps.slots.exportIcon />
          Export
        </rootProps.slots.baseButton>
      </rootProps.slots.baseTooltip>

      <GridMenu
        target={exportMenuTriggerRef.current}
        open={exportMenuOpen}
        onClose={closeExportMenu}
        position={"bottom-end"}
      >
        <rootProps.slots.baseMenuList
          id={exportMenuId}
          autoFocusItem={true}
          {...rootProps.slotProps?.baseMenuList}
          {...{
            sx: combineSxProps(
              {
                [`& .${menuItemClasses.root}:not(.${menuItemClasses.selected}) .${listItemTextClasses.primary}`]:
                  {
                    fontWeight: 400,
                  },
              },
              (rootProps.slotProps?.baseMenuList as any)?.sx,
            ),
          }}
        >
          {!printOptions?.disableToolbarButton && (
            <ExportPrint
              render={
                <rootProps.slots.baseMenuItem
                  {...rootProps.slotProps?.baseMenuItem}
                />
              }
              options={printOptions}
              onClick={closeExportMenu}
            >
              {apiRef.current.getLocaleText("toolbarExportPrint")}
            </ExportPrint>
          )}

          {!csvOptions?.disableToolbarButton && (
            <ExportCsv
              render={
                <rootProps.slots.baseMenuItem
                  {...rootProps.slotProps?.baseMenuItem}
                />
              }
              options={csvOptions}
              onClick={closeExportMenu}
            >
              {apiRef.current.getLocaleText("toolbarExportCSV")}
            </ExportCsv>
          )}

          {additionalExportMenuItems?.(closeExportMenu)}
        </rootProps.slots.baseMenuList>
      </GridMenu>
    </>
  );
}

export interface GridCustomToolbarExportButtonProps
  extends Pick<GridToolbarProps, "additionalExportMenuItems">,
    GridToolbarExportProps {
  /**
   * If it's true the export button will not be rendered.
   * @default false
   */
  disableExportSelector?: boolean;
}
