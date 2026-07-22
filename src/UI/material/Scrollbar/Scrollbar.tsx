"use client";

import * as React from "react";
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { CSSProperties, Theme } from "@/UI/styles/theme";
import mergeClasses from "@/UI/utils/mergeClasses";
import { memoTheme } from "@/UI/material/utils";
import scrollbarClasses, {
  ScrollbarClasses,
  ScrollBarClassesKey,
  ScrollbarComponentName,
} from "./scrollbarClasses";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import useThemeProps from "@/UI/styles/useThemeProps";
import { OverridableComponent, OverrideProps } from "../OverridableComponent";
import { scrollbarRootStyles } from "../styles/Scrollbar";

const ScrollBarRoot = styled(SimpleBar, {
  name: ScrollbarComponentName,
  slot: "root",
  overridesResolver: (
    _,
    styles: Record<ScrollBarClassesKey, CSSInterpolation>,
  ) => {
    return [
      styles.root,
      {
        [`.${scrollbarClasses.content}`]: styles.content,
        [`.${scrollbarClasses.wrapper}`]: styles.wrapper,
        [`.${scrollbarClasses.mask}`]: styles.mask,
        [`.${scrollbarClasses.offset}`]: styles.offset,
        [`.${scrollbarClasses.content}`]: styles.content,
        [`.${scrollbarClasses["content-wrapper"]}`]: styles["content-wrapper"],
        [`.${scrollbarClasses["hide-scrollbar"]}`]: styles["hide-scrollbar"],
        [`.${scrollbarClasses.placeholder}`]: styles.placeholder,
        /** ----------- */
        [`.${scrollbarClasses["height-auto-observer-wrapper"]}`]:
          styles["height-auto-observer-wrapper"],

        [`.${scrollbarClasses["height-auto-observer"]}`]:
          styles["height-auto-observer"],
        /** ----------- */
        [`.${scrollbarClasses.track}`]: styles.track,
        [`.${scrollbarClasses.dragging}`]: styles.dragging,
        /** ----------- */
        [`.${scrollbarClasses["scrollbar:before"]}`]:
          styles["scrollbar:before"],

        [`.${scrollbarClasses["scrollbar.simplebar-visible:before"]}`]:
          styles["scrollbar.simplebar-visible:before"],
        /** ----------- */
        [`.${scrollbarClasses.trackVertical}`]: styles.trackVertical,
        [`.${scrollbarClasses.trackHorizontal}`]: styles.trackHorizontal,
      },
    ];
  },
  shouldForwardProp: (prop) =>
    shouldForwardProp<ScrollBarProps>(prop, [
      "fillContent",
      "scrollBarTheme",
      "disableRootStyles",
      "scrollableNodeProps",
      "clickOnTrack",
    ]),
})<ScrollBarProps>(memoTheme(({ theme }) => scrollbarRootStyles(theme)));

/**
 * `Scrollbar`.
 */
const Scrollbar: OverridableComponent<ScrollBarTypeMap> = React.forwardRef(
  (inProps, ref) => {
    const props = useThemeProps({
      name: ScrollbarComponentName,
      props: inProps,
    });

    const {
      component,
      scrollBarTheme,
      disableRootStyles = false,
      fillContent = true,
      ...other
    } = props;

    return (
      <ScrollBarRoot
        clickOnTrack={false}
        {...other}
        fillContent={fillContent}
        scrollBarTheme={scrollBarTheme}
        disableRootStyles={disableRootStyles}
        scrollableNodeProps={{ ref, ...other?.scrollableNodeProps }}
        className={mergeClasses([scrollbarClasses.root, other?.className])}
        as={component}
      />
    );
  },
) as OverridableComponent<ScrollBarTypeMap>;

export type ScrollBarTheme = Partial<
  Record<keyof Omit<ScrollbarClasses, "root">, CSSProperties>
>;

export interface ScrollBarOwnProps {
  /**
   * The `scrollBarTheme` use to customize the scrollBar easily.
   */
  scrollBarTheme?: ScrollBarTheme | ((theme: Theme) => ScrollBarTheme);
  /**
   * If it's true, the default root styles will be disabled.
   * @default false
   * 
   * @example
   * ```tsx
   * minWidth: 0,
     minHeight: 0,
     flexGrow: 1,
     display: "flex",
     flexDirection: "column",
   */
  disableRootStyles?: boolean;
  /**
   * Fills the content.
   * @default true
   * 
   * @example
   * ```tsx
   * display: "flex",
     flex: "1 1 auto",
     minHeight: "100%",
     flexDirection: "column",
   */
  fillContent?: boolean;
}

export type ScrollBarTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = typeof SimpleBar,
> = {
  props: AdditionalProps & ScrollBarOwnProps;
  defaultComponent: RootComponent;
};

export type ScrollBarProps<
  RootComponent extends
    React.ElementType = ScrollBarTypeMap["defaultComponent"],
  AdditionalProps = {},
> = OverrideProps<
  ScrollBarTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default Scrollbar;
