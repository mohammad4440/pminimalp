"use client";

import * as React from "react";
import NavItemIcon, { NavItemIconProps } from "./NavItemIcon";
import InfoOutlined from "@mui/icons-material/InfoOutlined";
import mergeClasses from "@/UI/utils/mergeClasses";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import Tooltip from "@mui/material/Tooltip";
import { navItemCaptionIconStyles } from "../../styles/NavigationBar/NavItem/NavItemCaptionIcon";
import navItemClasses, {
  NavItemClassKey,
  NavItemComponentName,
} from "./NavItem/navItemClasses";
import { memoTheme } from "@/UI/material/utils";

const NavItemCaptionIconRoot = styled(NavItemIcon, {
  name: NavItemComponentName,
  slot: "NavItemCaptionIcon",
  overridesResolver: (_, styles: Record<NavItemClassKey, CSSInterpolation>) => {
    return [styles.captionIcon];
  },
})(memoTheme(({ theme }) => navItemCaptionIconStyles(theme)));

const NavItemCaptionIcon = (props: NavItemCaptionIconProps) => {
  const { captionText, ...other } = props;

  return (
    <Tooltip title={captionText}>
      <NavItemCaptionIconRoot
        {...other}
        className={mergeClasses([navItemClasses.captionIcon, other?.className])}
      >
        <InfoOutlined />
      </NavItemCaptionIconRoot>
    </Tooltip>
  );
};

export interface NavItemCaptionIconProps extends Partial<NavItemIconProps> {
  captionText: string;
}

export default NavItemCaptionIcon;
