"use client";

import { memoTheme } from "@/UI/material/utils";
import { Components } from "../../components";
import {
  ComponentColorClasses,
  ComponentColorKey,
  setComponentColorClasses,
  Theme,
} from "../../theme";
import { getSliderUtilityClass, sliderClasses } from "@mui/material/Slider";
import {
  sliderMarkLabelRootStyles,
  sliderMarkRootStyles,
  sliderRailRootStyles,
  sliderRootStyles,
  sliderThumbRootStyles,
  sliderTrackRootStyles,
  sliderValueLabelRootStyles,
} from "./styles";

setComponentColorClasses(sliderClasses, getSliderUtilityClass);

export const muiSliderCustomization: Components<Theme>["MuiSlider"] = {
  styleOverrides: {
    root: memoTheme(({ theme }) => sliderRootStyles(theme)),
    mark: memoTheme(({ theme }) => sliderMarkRootStyles(theme)),
    markLabel: memoTheme(({ theme }) => sliderMarkLabelRootStyles(theme)),
    track: memoTheme(() => sliderTrackRootStyles()),
    thumb: memoTheme(({ theme }) => sliderThumbRootStyles(theme)),
    valueLabel: memoTheme(({ theme }) => sliderValueLabelRootStyles(theme)),
    rail: memoTheme(({ theme }) => sliderRailRootStyles(theme)),
  },
};

declare module "@mui/material/Slider" {
  interface SliderPropsColorOverrides extends Record<ComponentColorKey, true> {}
  interface SliderClasses extends ComponentColorClasses {}
}
