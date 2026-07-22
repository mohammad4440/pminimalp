import { Theme } from "../../theme";
import { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import {
  pickersFilledInputClasses,
  pickersOutlinedInputClasses,
} from "@mui/x-date-pickers/PickersTextField";
import {
  muiFilledInputCustomizationByClasses,
  muiInputCustomization,
  muiOutlinedInputCustomizationByClasses,
} from "../../customizations";
import {
  ArrowIosBack,
  ArrowIosForward,
  CalendarDateDuoTone,
  ChevronDown,
  ClockCircleOutlined,
} from "@/UI/icons/minimal";

/** -- */
import { muiXClockCustomization } from "./Clock";
export * from "./Clock";
/** -- */
import { muiXPickerPopperCustomization } from "./PickerPopper";
export * from "./PickerPopper";
/** -- */
import { muiXPickersInputBaseCustomization } from "./PickersInputBase";
export * from "./PickersInputBase";
/** -- */
import { muiXPickersLayoutCustomization } from "./PickersLayout";
export * from "./PickersLayout";
/** -- */
import {
  muiXDateTimePickerToolbarCustomization,
  muiXPickersToolbarButtonCustomization,
} from "./PickersToolbar";
export * from "./PickersToolbar";

const datePickerDefaultProps = {
  slots: { openPickerIcon: CalendarDateDuoTone },
};
const timePickerDefaultProps = {
  slots: { openPickerIcon: ClockCircleOutlined },
};

/**
 * The complete mui-x date picker components style overrides object.
 */
export const muiXPickersComponents: PickerComponents<Theme> = {
  MuiPickersTextField: { defaultProps: { color: "standard" } },
  MuiClock: muiXClockCustomization,
  MuiPickerPopper: muiXPickerPopperCustomization,
  MuiPickersInputBase: muiXPickersInputBaseCustomization,
  MuiPickersLayout: muiXPickersLayoutCustomization,
  MuiDateTimePickerToolbar: muiXDateTimePickerToolbarCustomization,
  MuiPickersToolbarButton: muiXPickersToolbarButtonCustomization,
  /** -- */
  MuiPickersOutlinedInput: muiOutlinedInputCustomizationByClasses(
    pickersOutlinedInputClasses,
  ) as PickerComponents<Theme>["MuiPickersOutlinedInput"],
  MuiPickersFilledInput: muiFilledInputCustomizationByClasses(
    pickersFilledInputClasses,
  ) as PickerComponents<Theme>["MuiPickersFilledInput"],
  MuiPickersInput:
    muiInputCustomization as PickerComponents<Theme>["MuiPickersInput"],
  /** -- */
  MuiDateTimePickerTabs: {
    defaultProps: {
      dateIcon: <CalendarDateDuoTone />,
      timeIcon: <ClockCircleOutlined />,
    },
  },
  MuiPickersArrowSwitcher: {
    defaultProps: {
      slots: {
        leftArrowIcon: ArrowIosBack,
        rightArrowIcon: ArrowIosForward,
      },
    },
  },
  MuiPickersCalendarHeader: {
    defaultProps: { slots: { switchViewIcon: ChevronDown } },
  },
  /** -- */
  MuiDatePicker: {
    defaultProps: datePickerDefaultProps,
  },
  MuiDesktopDatePicker: {
    defaultProps: datePickerDefaultProps,
  },
  MuiMobileDatePicker: {
    defaultProps: datePickerDefaultProps,
  },
  MuiDateTimePicker: {
    defaultProps: datePickerDefaultProps,
  },
  MuiDesktopDateTimePicker: {
    defaultProps: datePickerDefaultProps,
  },
  MuiMobileDateTimePicker: {
    defaultProps: datePickerDefaultProps,
  },
  /** -- */
  MuiTimePicker: {
    defaultProps: timePickerDefaultProps,
  },
  MuiDesktopTimePicker: {
    defaultProps: timePickerDefaultProps,
  },
  MuiMobileTimePicker: {
    defaultProps: timePickerDefaultProps,
  },
};
