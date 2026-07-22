"use client";

import {
  AddCircle,
  ArrowDropDown,
  ArrowDropUp,
  CloseLineThin,
  DensityComfortable,
  DensityCompact,
  DensityStandard,
  Download,
  EyeClosed,
  FilterAlt,
  MoreHorizontal,
  MoreVertical,
  Search,
  TrashBin,
  ViewColumnRounded,
} from "@/UI/icons/minimal";
import GridResizeSeparatorIcon from "./GridResizeSeparatorIcon";
import RedoRounded from "@mui/icons-material/RedoRounded";
import UndoRounded from "@mui/icons-material/UndoRounded";
// --
import { Theme } from "../../theme";
import { DataGridComponents } from "@mui/x-data-grid/themeAugmentation";
import { DataGridProps, gridClasses } from "@mui/x-data-grid";
import { memoTheme } from "@/UI/material/utils";
import { vars } from "@mui/x-data-grid/internals";
import { paperRootBackgroundStyles } from "../../customizations";
import { varAlpha } from "../../colorManipulator";
import { iconButtonClasses } from "@mui/material/IconButton";
import { svgIconClasses } from "@mui/material/SvgIcon";
import { BasePopperStyled, BaseMenuItemStyled } from "./components";
import { GridCustomNoRowsOverlay } from "./overlays/GridCustomNoRowsOverlay";
import { GridCustomNoResultsOverlay } from "./overlays/GridCustomNoResultsOverlay";
import { GridCustomLoadingOverlay } from "./overlays/GridCustomLoadingOverlay";

export const muiXDataGridCustomization: DataGridComponents<Theme>["MuiDataGrid"] =
  {
    defaultProps: {
      pageSizeOptions: [25, 50, 100, { label: "All", value: -1 }],

      slots: {
        /** components */
        basePopper: BasePopperStyled,
        baseMenuItem: BaseMenuItemStyled,
        /** icons */
        columnMenuIcon: MoreHorizontal,
        columnFilteredIcon: FilterAlt,
        columnMenuFilterIcon: FilterAlt,
        columnMenuHideIcon: EyeClosed,
        columnMenuManageColumnsIcon: ViewColumnRounded,
        columnSelectorIcon: ViewColumnRounded,
        columnSortedAscendingIcon: ArrowDropUp,
        columnSortedDescendingIcon: ArrowDropDown,
        columnMenuSortAscendingIcon: ArrowDropUp,
        columnMenuSortDescendingIcon: ArrowDropDown,
        columnResizeIcon: GridResizeSeparatorIcon,

        openFilterButtonIcon: FilterAlt,
        exportIcon: Download,
        quickFilterIcon: Search,
        quickFilterClearIcon: (props) => (
          <CloseLineThin fontSize="small" {...(props as object)} />
        ),
        columnMenuClearIcon: (props) => (
          <CloseLineThin fontSize="small" {...(props as object)} />
        ),
        filterPanelDeleteIcon: (props) => (
          <CloseLineThin fontSize="small" {...(props as object)} />
        ),
        moreActionsIcon: MoreVertical,
        filterPanelAddIcon: AddCircle,
        filterPanelRemoveAllIcon: TrashBin,
        densityCompactIcon: DensityCompact,
        densityStandardIcon: DensityStandard,
        densityComfortableIcon: DensityComfortable,
        redoIcon: RedoRounded,
        undoIcon: UndoRounded,
        /** overlays */
        noRowsOverlay: GridCustomNoRowsOverlay,
        noResultsOverlay: GridCustomNoResultsOverlay,
        loadingOverlay: GridCustomLoadingOverlay,
      } as DataGridProps["slots"],
      slotProps: {
        baseButton: {
          variant: "text",
        },
        baseSelect: {
          native: true,
        },
        columnsManagement: { searchInputProps: { size: "medium" } },
      } as DataGridProps["slotProps"],
    },
    styleOverrides: {
      root: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          "--DataGrid-t-color-interactive-selected": "red",
          "--unstable_DataGrid-radius": 0,
          "--unstable_DataGrid-headWeight": theme.typography.fontWeightSemiBold,

          borderWidth: 0,
          backgroundColor: "transparent",
          scrollbarWidth: "thin",
          scrollbarColor: `${varAlpha(palette.text.disabledChannel, "40%")} ${varAlpha(palette.text.disabledChannel, "8%")}`,

          [`& .${gridClasses.columnHeaders} `]: {
            [`& .${gridClasses.filler}`]: {
              backgroundColor: palette.background.neutral,
            },
          },
        };
      }),
      mainContent: {
        flex: "1 1 0%",
      },
      toolbar: memoTheme(({ theme }) => ({
        padding: `calc(2 * ${(theme.vars || theme).spacing})`,
        minHeight: "auto",
        borderBottom: "none",
      })),
      toolbarDivider: { display: "none" },

      columnHeader: memoTheme(({ theme }) => {
        const palette = (theme.vars || theme).palette;

        return {
          color: palette.text.secondary,
          backgroundColor: palette.background.neutral,

          [`& .${gridClasses.columnHeaderTitle}`]: {
            color: "inherit",
          },

          [`&.${gridClasses["columnHeader--sorted"]}, &.${gridClasses["columnHeader--sorted"]} .${gridClasses.sortIcon}`]:
            {
              color: palette.text.primary,
            },
        };
      }),

      columnHeaderTitle: memoTheme(({ theme }) => ({
        color: (theme.vars || theme).palette.text.secondary,
        fontWeight: "var(--unstable_DataGrid-headWeight)",
      })),

      // this is just for checking
      // row: ({ theme }) => ({
      //   "--DataGrid-t-color-interactive-selected":
      //     theme.vars.palette.primaryMain.main,
      //   "--DataGrid-t-color-interactive-focus": `rgba(from ${theme.vars.palette.primaryMain.main} r g b / 1)`,
      // }),
      filterFormDeleteIcon: memoTheme(({ theme }) => ({
        [`& .${iconButtonClasses.root}`]: {
          padding: 5,
          backgroundColor: varAlpha(
            (theme.vars || theme).palette.grey["500Channel"],
            "16%",
          ),

          [`& .${svgIconClasses.root}`]: {
            width: 16,
            height: 16,
          },
        },
      })),

      sidebar: memoTheme(({ theme }) => paperRootBackgroundStyles(theme)),

      panelContent: memoTheme(({ theme }) => ({
        gap: `calc(4 * ${vars.spacingUnit})`,
        padding: `calc(3 * ${vars.spacingUnit}) calc(2.5 * ${vars.spacingUnit}) calc(3 * ${vars.spacingUnit}) calc(2 * ${vars.spacingUnit})`,

        [`&.${gridClasses.paper}`]: {
          ...paperRootBackgroundStyles(theme),
          boxShadow: (theme.vars || theme).customShadows.dropdown,
          padding: 0,
          margin: 0,
        },
      })),
      columnsManagement: {
        gap: `calc(0.5 * ${vars.spacingUnit})`,
      },
      columnsManagementHeader: {
        paddingTop: `calc(2.5 * ${vars.spacingUnit})`,
      },
      columnsManagementFooter: {
        paddingTop: `calc(1.5 * ${vars.spacingUnit})`,
        paddingBottom: `calc(1.5 * ${vars.spacingUnit})`,
      },
      cell: {
        borderTopStyle: "dashed",

        "&:hover": {
          color: vars.colors.interactive.selected,
        },
      },
      "cell--withRightBorder": {
        borderRightStyle: "dashed",
      },
      "cell--withLeftBorder": {
        borderLeftStyle: "dashed",
      },
      footerContainer: {
        borderTop: "1px dashed",

        [`& .${gridClasses.selectedRowCount}`]: {
          whiteSpace: "nowrap",
        },

        variants: [
          {
            props: {
              pagination: true,
            },
            style: {
              minHeight: "auto",
            },
          },
        ],
      },
    },
  };
