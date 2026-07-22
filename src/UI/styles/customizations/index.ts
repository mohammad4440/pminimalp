import { Components } from "../components";
import { Theme } from "../theme";

/** -- */
import { muiAccordionCustomization } from "./Accordion";
import { muiAccordionActionsCustomization } from "./AccordionActions";
import { muiAccordionDetailsCustomization } from "./AccordionDetails";
import { muiAccordionSummaryCustomization } from "./AccordionSummary";
export * from "./Accordion";
export * from "./AccordionActions";
export * from "./AccordionDetails";
export * from "./AccordionSummary";
/** -- */
import { muiAlertCustomization } from "./Alert";
export * from "./Alert";
/** -- */
import { muiAppBarCustomization } from "./AppBar";
export * from "./AppBar";
/** -- */
import { muiAvatarCustomization } from "./Avatar";
export * from "./Avatar";
/** -- */
import { muiBackdropCustomization } from "./Backdrop";
export * from "./Backdrop";
/** -- */
import { muiBadgeCustomization } from "./Badge";
export * from "./Badge";
/** -- */
import { muiBreadcrumbsCustomization } from "./Breadcrumbs";
export * from "./Breadcrumbs";
/** -- */
import { muiButtonCustomization } from "./Button";
import { muiButtonBaseCustomization } from "./ButtonBase";
import { muiButtonGroupCustomization } from "./ButtonGroup";
export * from "./Button";
export * from "./ButtonBase";
export * from "./ButtonGroup";
/** -- */
import { muiCheckboxCustomization } from "./Checkbox";
export * from "./Checkbox";
/** -- */
import { muiChipCustomization } from "./Chip";
export * from "./Chip";
/** -- */
import { muiCircularProgressCustomization } from "./CircularProgress";
export * from "./CircularProgress";
/** -- */
import { muiDialogCustomization } from "./Dialog";
import { muiDialogActionsCustomization } from "./DialogActions";
import { muiDialogContentCustomization } from "./DialogContent";
import { muiDialogContentTextCustomization } from "./DialogContentText";
import { muiDialogTitleCustomization } from "./DialogTitle";
export * from "./Dialog";
export * from "./DialogActions";
export * from "./DialogContent";
export * from "./DialogContentText";
export * from "./DialogTitle";
/** -- */
import { muiDividerCustomization } from "./Divider";
export * from "./Divider";
/** -- */
import { muiDrawerCustomization } from "./Drawer";
export * from "./Drawer";
/** -- */
import { muiFabCustomization } from "./Fab";
export * from "./Fab";
/** -- */
import { muiFilledInputCustomization } from "./FilledInput";
export * from "./FilledInput";
/** -- */
import { muiFormControlCustomization } from "./FormControl";
import { muiFormControlLabelCustomization } from "./FormControlLabel";
import { muiFormHelperTextCustomization } from "./FormHelperText";
import { muiFormLabelCustomization } from "./FormLabel";
export * from "./FormControl";
export * from "./FormControlLabel";
export * from "./FormHelperText";
export * from "./FormLabel";
/** -- */
import { muiIconButtonCustomization } from "./IconButton";
export * from "./IconButton";
/** -- */
import { muiInputCustomization } from "./Input";
import { muiInputBaseCustomization } from "./InputBase";
import { muiInputLabelCustomization } from "./InputLabel";
export * from "./Input";
export * from "./InputBase";
export * from "./InputLabel";
/** -- */
import { muiLinearProgressCustomization } from "./LinearProgress";
export * from "./LinearProgress";
/** -- */
import { muiLinkCustomization } from "./Link";
export * from "./Link";
/** -- */
import { muiListItemButtonCustomization } from "./ListItemButton";
import { muiListItemIconCustomization } from "./ListItemIcon";
import { muiListItemTextCustomization } from "./ListItemText";
import { muiListSubheaderCustomization } from "./ListSubheader";
export * from "./ListItemButton";
export * from "./ListItemIcon";
export * from "./ListItemText";
export * from "./ListSubheader";
/** -- */
import { muiMenuCustomization } from "./Menu";
import { muiMenuItemCustomization } from "./MenuItem";
export * from "./Menu";
export * from "./MenuItem";
/** -- */
import { muiNativeSelectCustomization } from "./NativeSelect";
export * from "./NativeSelect";
/** -- */
import { muiOutlinedInputCustomization } from "./OutlinedInput";
export * from "./OutlinedInput";
/** -- */
import { muiPaginationCustomization } from "./Pagination";
import { muiPaginationItemCustomization } from "./PaginationItem";
export * from "./Pagination";
export * from "./PaginationItem";
/** -- */
import { muiPaperCustomization } from "./Paper";
export * from "./Paper";
/** -- */
import { muiPopoverCustomization } from "./Popover";
export * from "./Popover";
/** -- */
import { muiRadioCustomization } from "./Radio";
export * from "./Radio";
/** -- */
import { muiRatingCustomization } from "./Rating";
export * from "./Rating";
/** -- */
import { muiSelectCustomization } from "./Select";
export * from "./Select";
/** -- */
import { muiSliderCustomization } from "./Slider";
export * from "./Slider";
/** -- */
import { muiStepCustomization } from "./Step";
import { muiStepIconCustomization } from "./StepIcon";
import { muiStepLabelCustomization } from "./StepLabel";
import { muiStepperCustomization } from "./Stepper";
export * from "./Step";
export * from "./StepIcon";
export * from "./StepLabel";
export * from "./Stepper";
/** -- */
import { muiSvgIconCustomization } from "./SvgIcon";
export * from "./SvgIcon";
/** -- */
import { muiSwitchCustomization } from "./Switch";
export * from "./Switch";
/** -- */
import { muiTabCustomization } from "./Tab";
import { muiTablePaginationCustomization } from "./TablePagination";
import { muiTabsCustomization } from "./Tabs";
export * from "./Tab";
export * from "./TablePagination";
export * from "./Tabs";
/** -- */
import { muiTimelineConnectorCustomization } from "./TimelineConnector";
export * from "./TimelineConnector";
/** -- */
import { muiToggleButtonCustomization } from "./ToggleButton";
import { muiToggleButtonGroupCustomization } from "./ToggleButtonGroup";
export * from "./ToggleButton";
export * from "./ToggleButtonGroup";
/** -- */
import { muiTooltipCustomization } from "./Tooltip";
export * from "./Tooltip";
/** -- */
import { muiTypographyCustomization } from "./Typography";
export * from "./Typography";

/**
 * The complete mui components style overrides object.
 */
export const muiComponentsThemeOverrides = {
  MuiAccordion: muiAccordionCustomization,
  MuiAccordionActions: muiAccordionActionsCustomization,
  MuiAccordionDetails: muiAccordionDetailsCustomization,
  MuiAccordionSummary: muiAccordionSummaryCustomization,
  /** -- */
  MuiAlert: muiAlertCustomization,
  /** -- */
  MuiAppBar: muiAppBarCustomization,
  /** -- */
  MuiAvatar: muiAvatarCustomization,
  /** -- */
  MuiBackdrop: muiBackdropCustomization,
  /** -- */
  MuiBadge: muiBadgeCustomization,
  /** -- */
  MuiBreadcrumbs: muiBreadcrumbsCustomization,
  /** -- */
  MuiButton: muiButtonCustomization,
  MuiButtonBase: muiButtonBaseCustomization,
  MuiButtonGroup: muiButtonGroupCustomization,
  /** -- */
  MuiCheckbox: muiCheckboxCustomization,
  /** -- */
  MuiChip: muiChipCustomization,
  /** -- */
  MuiCircularProgress: muiCircularProgressCustomization,
  /** -- */
  MuiDialog: muiDialogCustomization,
  MuiDialogActions: muiDialogActionsCustomization,
  MuiDialogContent: muiDialogContentCustomization,
  MuiDialogContentText: muiDialogContentTextCustomization,
  MuiDialogTitle: muiDialogTitleCustomization,
  /** -- */
  MuiDivider: muiDividerCustomization,
  /** -- */
  MuiDrawer: muiDrawerCustomization,
  /** -- */
  MuiFab: muiFabCustomization,
  /** -- */
  MuiFilledInput: muiFilledInputCustomization,
  /** -- */
  MuiFormControl: muiFormControlCustomization,
  MuiFormControlLabel: muiFormControlLabelCustomization,
  MuiFormHelperText: muiFormHelperTextCustomization,
  MuiFormLabel: muiFormLabelCustomization,
  /** -- */
  MuiIconButton: muiIconButtonCustomization,
  /** -- */
  MuiInput: muiInputCustomization,
  MuiInputBase: muiInputBaseCustomization,
  MuiInputLabel: muiInputLabelCustomization,
  /** -- */
  MuiLinearProgress: muiLinearProgressCustomization,
  /** -- */
  MuiLink: muiLinkCustomization,
  /** -- */
  MuiListItemButton: muiListItemButtonCustomization,
  MuiListItemIcon: muiListItemIconCustomization,
  MuiListItemText: muiListItemTextCustomization,
  MuiListSubheader: muiListSubheaderCustomization,
  /** -- */
  MuiMenu: muiMenuCustomization,
  MuiMenuItem: muiMenuItemCustomization,
  /** -- */
  MuiNativeSelect: muiNativeSelectCustomization,
  /** -- */
  MuiOutlinedInput: muiOutlinedInputCustomization,
  /** -- */
  MuiPagination: muiPaginationCustomization,
  MuiPaginationItem: muiPaginationItemCustomization,
  /** -- */
  MuiPaper: muiPaperCustomization,
  /** -- */
  MuiPopover: muiPopoverCustomization,
  /** -- */
  MuiRadio: muiRadioCustomization,
  /** -- */
  MuiRating: muiRatingCustomization,
  /** -- */
  MuiSelect: muiSelectCustomization,
  /** -- */
  MuiSlider: muiSliderCustomization,
  /** -- */
  MuiStep: muiStepCustomization,
  MuiStepIcon: muiStepIconCustomization,
  MuiStepLabel: muiStepLabelCustomization,
  MuiStepper: muiStepperCustomization,
  /** -- */
  MuiSvgIcon: muiSvgIconCustomization,
  /** -- */
  MuiSwitch: muiSwitchCustomization,
  /** -- */
  MuiTab: muiTabCustomization,
  MuiTablePagination: muiTablePaginationCustomization,
  MuiTabs: muiTabsCustomization,
  /** -- */
  MuiTimelineConnector: muiTimelineConnectorCustomization,
  /** -- */
  MuiToggleButton: muiToggleButtonCustomization,
  MuiToggleButtonGroup: muiToggleButtonGroupCustomization,
  /** -- */
  MuiTooltip: muiTooltipCustomization,
  /** -- */
  MuiTypography: muiTypographyCustomization,
};
