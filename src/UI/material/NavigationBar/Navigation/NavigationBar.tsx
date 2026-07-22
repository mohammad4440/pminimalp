"use client";

import * as React from "react";
import {
  NavComponentName,
  getNavigationBarUtilityClass,
  NavClasses,
} from "./navClasses";
import composeClasses from "@/UI/utils/composeClasses";
import useMediaQuery from "@/UI/hooks/useMediaQuery";
import useTheme from "@/UI/styles/useTheme";
import useThemeProps from "@/UI/styles/useThemeProps";
import capitalize from "@/UI/utils/capitalize";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import { ArrowIosBack, ArrowIosForward } from "@/UI/icons/minimal";
import { Global } from "@emotion/react";
import { pxToRem } from "@/UI/utils/font";
import { NAVIGATION_Bar_PLUGINS } from "./NavigationBar.plugins";
import { useNavigationBar } from "../hooks/useNavigationBar";
import { NavItemSelectionModel } from "../hooks/plugins/useNavItemSelection";
import NavApiContext from "../contexts/NavApiContext";
import useNavRootProps from "../hooks/core/useNavRootProps";
import useNavState from "../hooks/core/useNavState";
import { useNavCSSVariables } from "./cssVariables";
import {
  NavigationBarOwnerState,
  NavigationBarOwnProps,
  NavigationBarProps,
} from "./NavigationBar.types";
import { UseNavigationBarApiReturnValue } from "../hooks/useNavigationBarApi";
import { GlobalStyles as SystemGlobalStyles } from "@mui/system";

/**
 * slots -----
 */
import NavRootSlot from "../components/NavRootSlot";
import NavRootHorizontalContainerSlot from "../components/NavRootHorizontalContainerSlot";
import NavRootNavSlot from "../components/NavRootNavSlot";
import NavLayoutSlot from "../components/NavLayoutSlot";
import NavMainSlot from "../components/NavMainSlot";
import NavMainContainerSlot from "../components/NavMainContainerSlot";
import NavHeaderSectionSlot from "../components/NavHeaderSectionSlot";
import NavToggleDensityButtonSlot from "../components/NavToggleDensityButtonSlot";
import NavigationTreeView from "../components/NavigationTreeView";
import NavSwipeableDrawerSlot from "../components/NavSwipeableDrawerSlot";
/**
 * The NavigationBar utility classes
 */
export const useNavigationBarUtilityClasses = (
  ownerState: NavigationBarOwnerState,
) => {
  const { classes, orientation, density } = ownerState;

  const slots = {
    root: ["root"],
    rootHorizontalContainer: [
      "rootHorizontalContainer",
      `orientation${capitalize(orientation as string)}`,
      `density${capitalize(density as string)}`,
    ],
    rootNav: [
      "rootNav",
      `orientation${capitalize(orientation as string)}`,
      `density${capitalize(density as string)}`,
    ],
    layout: ["layout"],
    main: ["main"],
    mainContainer: ["mainContainer"],
    treeViewNav: ["treeViewNav"],
    container: ["container"],
    treeView: ["treeView"],
    headerSection: ["section", "headerSection"],
    footerSection: ["section", "footerSection"],
    swipeableDrawer: ["swipeableDrawer"],
    toggleDensityButton: ["toggleDensityButton"],
  };

  return composeClasses(slots, getNavigationBarUtilityClass, classes);
};

const NavigationBarRaw = ({
  navApiRef,
}: {
  navApiRef: UseNavigationBarApiReturnValue;
}) => {
  const {
    headerContainer,
    headerSection,
    slotProps,
    slots,
    mobileModeQuery = (theme) => theme.breakpoints.down("lg"),
    disableAutoChangeExpansionMode,
    classes,
    ownerState,
    children,
  } = useNavRootProps();

  const { menuOpen, density, orientation } = useNavState([
    "menuOpen",
    "density",
    "orientation",
  ]);

  const theme = useTheme();
  const mobileMode = useMediaQuery(mobileModeQuery(theme));

  React.useEffect(() => {
    if (!disableAutoChangeExpansionMode) {
      navApiRef.current.setItemExpansionMode(
        orientation === "horizontal"
          ? "popper"
          : density === "compact"
            ? "popper"
            : "collapse",
      );
    }
  }, [density, orientation, disableAutoChangeExpansionMode]);

  /**
   * The main NavigationTreeView
   */
  const [TreeView, treeViewProps] = useSlotAndSlotProps({
    slot: slots?.treeView,
    slotProps: slotProps?.treeView,
    elementType: NavigationTreeView,
    ownerState,
  });

  /**
   * HeaderSection
   */
  const [HeaderSection, headerSectionProps] = useSlotAndSlotProps({
    slot: slots?.headerSection,
    slotProps: slotProps?.headerSection,
    elementType: NavHeaderSectionSlot,
    defaultProps: {
      className: classes.headerSection,
    },
    ownerState,
  });

  /**
   * ToggleDensityButton
   */
  const [ToggleDensityButton, toggleDensityButtonProps] = useSlotAndSlotProps({
    slot: slots?.toggleDensityButton,
    slotProps: slotProps?.toggleDensityButton,
    elementType: NavToggleDensityButtonSlot,
    ownerState,
  });

  /**
   * RootNav
   */
  const [RootNav, rootNavProps] = useSlotAndSlotProps({
    slot: slots?.rootNav,
    slotProps: slotProps?.rootNav,
    elementType: NavRootNavSlot,
    defaultProps: {
      className: classes.rootNav,
      sx: mobileMode
        ? {
            width: "100%",
            flexDirection: "row",
          }
        : {},
    },
    ownerState,
  });

  /**
   * LayoutRoot
   */
  const [LayoutRoot, layoutProps] = useSlotAndSlotProps({
    slot: slots?.layout,
    slotProps: slotProps?.layout,
    elementType: NavLayoutSlot,
    defaultProps: {
      className: classes.layout,
    },
    ownerState,
  });

  /**
   * Main
   */
  const [Main, mainProps] = useSlotAndSlotProps({
    slot: slots?.main,
    slotProps: slotProps?.main,
    elementType: NavMainSlot,
    defaultProps: {
      className: classes.main,
    },
    ownerState,
  });

  /**
   * MainContainer
   */
  const [MainContainer, mainContainerProps] = useSlotAndSlotProps({
    slot: slots?.mainContainer,
    slotProps: slotProps?.mainContainer,
    elementType: NavMainContainerSlot,
    defaultProps: {
      className: classes.mainContainer,
    },
    ownerState,
  });

  /**
   * SwipeableDrawerRoot
   */
  const [SwipeableDrawerRoot, swipeableDrawerProps] = useSlotAndSlotProps({
    slot: slots?.swipeableDrawer,
    slotProps: slotProps?.swipeableDrawer,
    elementType: NavSwipeableDrawerSlot,
    defaultProps: {
      open: menuOpen,
      onOpen: () => navApiRef.current.setMenuOpen(true),
      onClose: () => navApiRef.current.setMenuOpen(false),
      component: "nav",
      className: classes.swipeableDrawer,
    },
    ownerState,
  });

  /**
   * NavigationBarRoot
   */
  const [NavigationBarRoot, navigationBarRootProps] = useSlotAndSlotProps({
    slot: slots?.root,
    slotProps: slotProps?.root,
    elementType: NavRootSlot,
    defaultProps: {
      className: classes.root,
      "aria-orientation": orientation,
    },
    ownerState,
  });

  /**
   * NavigationBar rootHorizontalContainer
   */
  const [RootHorizontalContainer, rootHorizontalContainerProps] =
    useSlotAndSlotProps({
      slot: slots?.rootHorizontalContainer,
      slotProps: slotProps?.rootHorizontalContainer,
      elementType: NavRootHorizontalContainerSlot,
      defaultProps: {
        className: classes.rootHorizontalContainer,
      },
      ownerState,
    });

  /**
   * renders the navigation bar with other components.
   */
  const renderNavigationBar = (
    <>
      {orientation === "vertical" && (
        <ToggleDensityButton {...toggleDensityButtonProps}>
          {density === "compact" ? (
            <ArrowIosForward fontSize="small" />
          ) : (
            <ArrowIosBack fontSize="small" />
          )}
        </ToggleDensityButton>
      )}

      {headerSection && (
        <HeaderSection {...headerSectionProps}>{headerSection}</HeaderSection>
      )}

      <TreeView {...treeViewProps} />
    </>
  );

  const renderRootNavWithHeaderContainer = (
    <>
      {orientation === "horizontal" && headerContainer}

      {!mobileMode && (
        <RootNav {...rootNavProps}>{renderNavigationBar}</RootNav>
      )}
    </>
  );

  return (
    <NavigationBarRoot {...navigationBarRootProps}>
      {orientation === "horizontal" ? (
        <RootHorizontalContainer {...rootHorizontalContainerProps}>
          {renderRootNavWithHeaderContainer}
        </RootHorizontalContainer>
      ) : (
        renderRootNavWithHeaderContainer
      )}

      <LayoutRoot {...layoutProps}>
        {orientation === "vertical" && headerContainer}

        <Main {...mainProps}>
          <MainContainer {...mainContainerProps}>{children}</MainContainer>
        </Main>
      </LayoutRoot>

      {mobileMode && (
        <SwipeableDrawerRoot {...swipeableDrawerProps}>
          {renderNavigationBar}
        </SwipeableDrawerRoot>
      )}
    </NavigationBarRoot>
  );
};

/**
 * NavigationBar
 */
const NavigationBar: NavigationBarComponent = React.memo((inProps) => {
  const props = useThemeProps({
    name: NavComponentName,
    props: inProps,
  });

  const navApiRef = useNavigationBar({
    plugins: NAVIGATION_Bar_PLUGINS,
    rootProps: props,
  });

  const globalCssVariables = useNavCSSVariables(props.cssVariables);

  return (
    <>
      <SystemGlobalStyles styles={globalCssVariables.css} />
      <NavApiContext.Provider value={navApiRef}>
        <NavigationBarRaw navApiRef={navApiRef} />
      </NavApiContext.Provider>
    </>
  );
}) as NavigationBarComponent;

interface NavigationBarComponent {
  (props: NavigationBarProps): React.JSX.Element;
  propTypes?: any;
}

export default NavigationBar;
