"use client";

import * as React from "react";
import {
  GridDensity,
  gridDensitySelector,
  GridMenu,
  GridSlotProps,
  useGridApiContext,
  useGridRootProps,
  useGridSelector,
} from "@mui/x-data-grid";
import {
  DensityComfortable,
  DensityCompact,
  DensityStandard,
  EyeClosed,
  Settings,
} from "@/UI/icons/minimal";
import { toolbarButtonRendererProps } from "./helpers";
import useId from "@/UI/utils/useId";
import { listItemTextClasses } from "@mui/material/ListItemText";
import { menuItemClasses } from "@mui/material/MenuItem";
import combineSxProps from "@/UI/utils/combineSxProps";
import capitalize from "@/UI/utils/capitalize";

export interface GridToolbarSettingsDensityOptions {
  icon: React.ReactNode;
  value: GridDensity;
  label: string;
}
const gridToolbarSettingsDensityOptions: GridToolbarSettingsDensityOptions[] = [
  {
    icon: <DensityCompact />,
    value: "compact",
    label: "Compact density",
  },
  {
    icon: <DensityStandard />,
    value: "standard",
    label: "Standard density",
  },
  {
    icon: <DensityComfortable />,
    value: "comfortable",
    label: "Comfortable density",
  },
];

export interface GridToolbarSettingsBorderOptions {
  icon: React.ReactNode;
  value: string;
  label: string;
}
const gridToolbarSettingsBorderOptions: GridToolbarSettingsBorderOptions[] = [
  {
    icon: <EyeClosed fontSize="small" />,
    value: "showColumnBorders",
    label: "Show column borders",
  },
  {
    icon: <EyeClosed fontSize="small" />,
    value: "showCellBorders",
    label: "Show cell borders",
  },
];

export function GridCustomToolbarSettingsButton(
  props: GridCustomToolbarSettingsButtonProps,
) {
  const {
    disableSettingsSelector = false,
    disableDensitySelectors = false,
    disableBorderSelectors = false,
    additionalMenuItems,
    slotProps,
  } = props;
  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();

  const [settingsMenuOpen, setSettingsMenuOpen] = React.useState(false);
  const settingsMenuTriggerRef = React.useRef(null);
  const settingsMenuId = useId();
  const closeSettingsMenu = () => {
    setSettingsMenuOpen(false);
  };

  /**
   * For density
   */
  const density = useGridSelector(apiRef, gridDensitySelector);

  const handleDensityOnClick = (
    newDensity: GridDensity,
    event: React.MouseEvent<HTMLElement, MouseEvent>,
  ) => {
    apiRef.current.setDensity(newDensity);
    rootProps.slotProps?.baseMenuItem?.onClick?.(event);
    closeSettingsMenu();
  };

  /**
   * For borders
   */
  // const density = useGridSelector(apiRef, gridDensitySelector);

  // const handleDensityOnClick = (newDensity: GridDensity) => {
  //   apiRef.current.setDensity(newDensity);
  //   closeSettingsMenu();
  // };

  if (disableSettingsSelector) return null;

  return (
    <>
      <rootProps.slots.baseTooltip title={"Settings"} {...slotProps?.tooltip}>
        <rootProps.slots.baseButton
          ref={settingsMenuTriggerRef}
          size="small"
          id="settings-menu-trigger"
          aria-controls="settings-menu"
          aria-haspopup={true}
          aria-expanded={settingsMenuOpen ? "true" : undefined}
          onClick={() => setSettingsMenuOpen(!settingsMenuOpen)}
          {...toolbarButtonRendererProps({
            ...rootProps.slotProps?.baseButton,
            ...slotProps?.button,
          })}
        >
          <Settings />
          Settings
        </rootProps.slots.baseButton>
      </rootProps.slots.baseTooltip>

      <GridMenu
        target={settingsMenuTriggerRef.current}
        open={settingsMenuOpen}
        onClose={closeSettingsMenu}
        position={"bottom-end"}
      >
        <rootProps.slots.baseMenuList
          id={settingsMenuId}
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
          {!disableDensitySelectors &&
            gridToolbarSettingsDensityOptions.map((option, i) => {
              const IconStart = (rootProps.slots as Record<string, any>)[
                `density${capitalize(option.value)}Icon`
              ];

              return (
                <rootProps.slots.baseMenuItem
                  key={i}
                  value={option.value}
                  selected={option.value === density}
                  iconStart={<IconStart />}
                  {...rootProps.slotProps?.baseMenuItem}
                  onClick={(e) => handleDensityOnClick(option.value, e)}
                >
                  {option.label}
                </rootProps.slots.baseMenuItem>
              );
            })}

          {!disableBorderSelectors && (
            <>
              <rootProps.slots.baseDivider />

              {gridToolbarSettingsBorderOptions.map((option, i) => (
                <rootProps.slots.baseMenuItem
                  key={i}
                  value={option.value}
                  selected={option.value === density}
                  iconStart={option.icon}
                  {...rootProps.slotProps?.baseMenuItem}
                  onClick={() => closeSettingsMenu()}
                >
                  {option.label}
                </rootProps.slots.baseMenuItem>
              ))}
            </>
          )}

          {additionalMenuItems?.(closeSettingsMenu)}
        </rootProps.slots.baseMenuList>
      </GridMenu>
    </>
  );
}

export interface GridCustomToolbarSettingsButtonProps {
  /**
   * If it's true the settings button will not be rendered.
   * @default false
   */
  disableSettingsSelector?: boolean;
  /**
   * If it's true the density menuItems will not be rendered.
   * @default false
   */
  disableDensitySelectors?: boolean;
  /**
   * If it's true the border menuItems will not be rendered.
   * @default false
   */
  disableBorderSelectors?: boolean;
  /**
   * Defines menu items at the end of `GridMenu`.
   */
  additionalMenuItems?: (onMenuItemClick: () => void) => React.ReactNode;
  /**
   * The props used for each slot inside.
   * @default {}
   */
  slotProps?: {
    button?: Partial<GridSlotProps["baseButton"]>;
    tooltip?: Partial<GridSlotProps["baseTooltip"]>;
  };
}
