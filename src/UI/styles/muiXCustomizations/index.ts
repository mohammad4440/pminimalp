import { DataGridComponents } from "@mui/x-data-grid/themeAugmentation";
import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { TreeViewComponents } from "@mui/x-tree-view/themeAugmentation";
import { Theme } from "../theme";

/** DataGrid */
import { muiXDataGridCustomization } from "./DataGrid";
export * from "./DataGrid";
/** DatePickers */
import { muiXPickersComponents } from "./DatePickers";
export * from "./DatePickers";

export interface MuiXComponents<Theme = unknown>
  extends DataGridComponents<Theme>,
    PickerComponents<Theme>,
    TreeViewComponents<Theme> {}

/**
 * The complete mui components style overrides object.
 */
export const muiXComponentsThemeOverrides = {
  MuiDataGrid: muiXDataGridCustomization,
  ...muiXPickersComponents,
};
