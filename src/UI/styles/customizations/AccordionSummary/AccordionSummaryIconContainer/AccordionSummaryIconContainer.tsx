"use client";

import * as React from "react";
import Box, { BoxProps } from "@mui/material/Box";
import mergeClasses from "@/UI/utils/mergeClasses";
import { AddLine, MinimizeLine } from "@/UI/icons/minimal";
import { CreateSlotsAndSlotProps, SlotProps } from "@/UI/material/utils";
import { SvgIconProps } from "@mui/material/SvgIcon";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import { accordionSummaryIconContainerClasses } from "./accordionSummaryIconContainerClasses";
import styled from "@/UI/styles/styled";
import { CSSProperties, Theme } from "@/UI/styles/theme";
import { memoTheme } from "@/UI/material/utils";

const AccordionSummaryIconContainerRoot = styled(Box)(
  memoTheme(() => ({
    transition: "inherit",
    transform: "rotate(0deg)",
    width: 24,
    height: 24,
    display: "flex",
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  })),
);

const iconStyles = (theme: Theme): CSSProperties => ({
  width: 18,
  height: 18,
  position: "absolute",
  transition: theme.transitions.create(["transform", "opacity"], {
    duration: theme.transitions.duration.shortest,
  }),
});

export const AccordionSummaryIconContainerPlusIcon = styled(AddLine)(
  memoTheme(({ theme }) => ({
    ...iconStyles(theme),
    transform: "scale(1)",
    opacity: 1,
  })),
);

export const AccordionSummaryIconContainerMinusIcon = styled(MinimizeLine)(
  memoTheme(({ theme }) => ({
    ...iconStyles(theme),
    transform: "scale(0.4)",
    opacity: 0,
  })),
);

const AccordionSummaryIconContainer = ({
  slots,
  slotProps,
  ...props
}: AccordionSummaryIconContainerProps) => {
  const [PlusIcon, plusIconProps] = useSlotAndSlotProps({
    slot: slots?.plusIcon,
    slotProps: slotProps?.plusIcon,
    elementType: AccordionSummaryIconContainerPlusIcon,
    defaultProps: {
      color: "standard",
      className: accordionSummaryIconContainerClasses.plusIcon,
    },
  });

  const [MinusIcon, minusIconProps] = useSlotAndSlotProps({
    slot: slots?.minusIcon,
    slotProps: slotProps?.minusIcon,
    elementType: AccordionSummaryIconContainerMinusIcon,
    defaultProps: {
      color: "standard",
      className: accordionSummaryIconContainerClasses.minusIcon,
    },
  });

  return (
    <AccordionSummaryIconContainerRoot
      component={"span"}
      {...props}
      className={mergeClasses([
        accordionSummaryIconContainerClasses.container,
        props?.className,
      ])}
    >
      <PlusIcon {...plusIconProps} />
      <MinusIcon {...minusIconProps} />
    </AccordionSummaryIconContainerRoot>
  );
};

export type AccordionSummaryIconContainerSlotsAndSlotProps =
  CreateSlotsAndSlotProps<
    {
      plusIcon: React.ElementType;
      minusIcon: React.ElementType;
    },
    {
      plusIcon: SlotProps<React.ElementType<SvgIconProps>>;
      minusIcon: SlotProps<React.ElementType<SvgIconProps>>;
    }
  >;
export interface AccordionSummaryIconContainerProps
  extends BoxProps,
    AccordionSummaryIconContainerSlotsAndSlotProps {}

export default AccordionSummaryIconContainer;
