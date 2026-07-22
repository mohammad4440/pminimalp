"use client";

import Box from "@mui/material/Box";

import DarkModeIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeIcon from "@mui/icons-material/LightModeRounded";
import { memo } from "react";
import useColorScheme from "@/UI/styles/useColorScheme";
import { MenuItem, Select, SelectProps, Tooltip } from "@mui/material";

const NavModeSelectTheme = memo((props: NavModeSelectThemeProps) => {
  const { mode = "light", systemMode, setMode } = useColorScheme();

  const toggleMode = (targetMode: "system" | "light" | "dark") => () =>
    setMode(targetMode);

  if (!mode) {
    return (
      <Box
        data-screenshot="toggle-mode"
        sx={(theme) => ({
          verticalAlign: "bottom",
          display: "inline-flex",
          width: "2.25rem",
          height: "2.25rem",
          borderRadius: theme.shape.borderRadius,
          border: "1px solid",
          borderColor: theme.palette.divider,
        })}
      />
    );
  }
  const resolvedMode = (systemMode || mode) as "light" | "dark";
  const icon = {
    light: <LightModeIcon />,
    dark: <DarkModeIcon />,
  }[resolvedMode];

  return (
    <Select {...props} value={mode}>
      <MenuItem
        onClick={toggleMode("system")}
        value={"system"}
        selected={mode === "system"}
      >
        System
      </MenuItem>
      <MenuItem
        onClick={toggleMode("light")}
        value={"light"}
        selected={mode === "light"}
      >
        Light
      </MenuItem>
      <MenuItem
        onClick={toggleMode("dark")}
        value={"dark"}
        selected={mode === "dark"}
      >
        Dark
      </MenuItem>
    </Select>
  );
});

export type NavModeSelectThemeProps = SelectProps;

export default NavModeSelectTheme;
