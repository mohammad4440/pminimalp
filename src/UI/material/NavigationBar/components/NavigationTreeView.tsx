"use client";

import * as React from "react";
import Scrollbar, {
  ScrollBarProps,
  ScrollBarTheme,
} from "@/UI/material/Scrollbar";
import styled, { CSSInterpolation } from "@/UI/styles/styled";
import { Theme } from "@/UI/styles/theme";
import { CreateSlotsAndSlotProps, memoTheme, SlotProps } from "../../utils";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import shouldForwardProp from "@/UI/styles/shouldForwardProp";
import {
  OverridableComponent,
  OverrideProps,
} from "../../OverridableComponent";
import useNavRootProps from "../hooks/core/useNavRootProps";
import useNavState from "../hooks/core/useNavState";
import NavItem, {
  navItemClasses,
  NavItemDefId,
  NavItemTransitionGroupRootUL,
} from "../NavItem";
import { useNavigationBarApi } from "../hooks/useNavigationBarApi";
import { NavStoreState } from "../store";
import NavFooterSectionSlot from "./NavFooterSectionSlot";
import { NavigationBarClassKey } from "../Navigation/navClasses";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";
import { NAVIGATION_TREE_VIEW_ROOT_PARENT_ID } from "../hooks/plugins";
import { navTreeViewNavStyles } from "../../styles/NavigationBar/Nav/NavTreeView";

export const NavigationNav = styled("nav", {
  shouldForwardProp: (prop: string) =>
    shouldForwardProp<NavigationTreeViewSlotNavProps>(prop, [
      "density",
      "orientation",
      "hideSubHeader",
    ]),
  overridesResolver: (
    _,
    styles: Record<NavigationBarClassKey, CSSInterpolation>,
  ) => {
    return [styles.treeViewNav];
  },
})<NavigationTreeViewSlotProps["nav"]>(
  memoTheme(({ theme }) => navTreeViewNavStyles(theme)),
) as React.FC<NavigationTreeViewSlotProps["nav"]>;

const NavigationTreeView: OverridableComponent<NavigationTreeViewTypeMap> =
  React.forwardRef((inProps, ref: React.Ref<HTMLUListElement>) => {
    const { baseComponent, slots, slotProps, ...props } = inProps;
    const ownerState = inProps as NavigationTreeViewOwnerState;

    const {
      footerSection,
      slots: navSlots,
      slotProps: navSlotProps,
      classes,
    } = useNavRootProps(["footerSection", "slots", "slotProps", "classes"]);

    const { density, orientation, hideSubHeader } = useNavState([
      "density",
      "orientation",
      "hideSubHeader",
    ]);

    const navApiRef = useNavigationBarApi();

    const items = navApiRef.current.getItemOrderedChildrenIds<string>(
      NAVIGATION_TREE_VIEW_ROOT_PARENT_ID,
    );

    React.useEffect(() => {
      navApiRef.current.setState((state) => {
        state.treeView.props = inProps as NavStoreState["treeView"]["props"];
      });
    }, [inProps]);

    const [FooterSection, footerSectionProps] = useSlotAndSlotProps({
      slot: navSlots?.footerSection,
      slotProps: navSlotProps?.footerSection,
      elementType: NavFooterSectionSlot,
      defaultProps: {
        className: classes.footerSection,
        density,
      },
      ownerState,
    });

    /**
     * TreeView Slots and SlotProps
     */
    const scrollBarThemeProps = React.useCallback(
      ((theme) => {
        const rootSlotProps = resolveMaybeFn(slotProps?.root, ownerState);
        const scrollBarTheme = (theme: Theme) =>
          resolveMaybeFn(rootSlotProps?.scrollBarTheme, theme);

        return {
          ...scrollBarTheme(theme),
          trackVertical: {
            ...(density === "compact" && {
              opacity: 0,
            }),
            ...scrollBarTheme(theme)?.trackVertical,
          },
        };
      }) as (theme: Theme) => ScrollBarTheme,
      [orientation, density, slotProps?.root, ownerState],
    );

    const [NavigationTreeViewRoot, navigationTreeViewRootProps] =
      useSlotAndSlotProps({
        slot: slots?.root,
        slotProps: slotProps?.root,
        elementType: Scrollbar,
        defaultProps: {
          className: classes.treeView,
          scrollBarTheme: scrollBarThemeProps,
        },
        ownerState,
      });

    const [NavigationTreeViewNav, navigationTreeViewNavProps] =
      useSlotAndSlotProps({
        slot: slots?.nav,
        slotProps: slotProps?.nav,
        elementType: NavigationNav,
        defaultProps: {
          className: classes.treeViewNav,
          orientation,
          density,
          hideSubHeader,
        },
        ownerState,
      });

    const [BaseComponent, baseComponentProps] = useSlotAndSlotProps({
      slot: baseComponent,
      additionalProps: props,
      elementType: NavItemTransitionGroupRootUL,
      defaultProps: {
        className: navItemClasses.root__ul,
        ref,
      },
      ownerState,
    });

    const runNavItem = React.useCallback(
      (itemId: NavItemDefId, i: number) => (
        <NavItem
          key={i}
          itemId={itemId}
          itemSlot={navSlots?.treeItem}
          itemSlotProps={navSlotProps?.treeItem}
        />
      ),
      [navSlots?.treeItem, navSlotProps?.treeItem],
    );

    return (
      <NavigationTreeViewRoot {...navigationTreeViewRootProps}>
        <NavigationTreeViewNav {...navigationTreeViewNavProps}>
          <BaseComponent {...baseComponentProps}>
            {items.map(runNavItem)}
          </BaseComponent>
        </NavigationTreeViewNav>

        {footerSection && (
          <FooterSection {...footerSectionProps}>{footerSection}</FooterSection>
        )}
      </NavigationTreeViewRoot>
    );
  }) as OverridableComponent<NavigationTreeViewTypeMap>;

export interface NavigationTreeViewSlotPropsRootOverrides {}
export interface NavigationTreeViewSlotPropsNavOverrides {}

export interface NavigationTreeViewSlots {
  /**
   * The component that renders the `root` slot.
   * @default Scrollbar
   */
  root: React.JSXElementConstructor<ScrollBarProps>;
  /**
   * The component that renders the `nav` slot.
   * @default "nav"
   */
  nav: React.ElementType;
}

interface NavigationTreeViewSlotNavProps
  extends Pick<
    NavigationBarOwnProps,
    "density" | "orientation" | "hideSubHeader"
  > {}

export interface NavigationTreeViewSlotProps {
  /**
   * Props forwarded to the `root` component. By default, the available props are based on the `root` component.
   */
  root: SlotProps<
    React.ElementType<ScrollBarProps>,
    NavigationTreeViewSlotPropsRootOverrides,
    NavigationTreeViewOwnerState
  >;
  /**
   * Props forwarded to the `nav` component. By default, the available props are based on the `nav` component.
   */
  nav: SlotProps<
    "nav",
    NavigationTreeViewSlotNavProps & NavigationTreeViewSlotPropsNavOverrides,
    NavigationTreeViewOwnerState
  >;
}

export type NavigationTreeViewSlotsAndSlotProps = CreateSlotsAndSlotProps<
  NavigationTreeViewSlots,
  NavigationTreeViewSlotProps
>;

export interface NavigationTreeViewOwnProps
  extends NavigationTreeViewSlotsAndSlotProps {
  /**
   * The component that renders the base slot.
   * @default "ul"
   */
  baseComponent?: React.ElementType;
}

export interface NavigationTreeViewOwnerState extends NavigationTreeViewProps {}

export type NavigationTreeViewTypeMap<
  AdditionalProps = {},
  RootComponent extends React.ElementType = "ul",
> = {
  props: AdditionalProps & NavigationTreeViewOwnProps;
  defaultComponent: RootComponent;
};

export type NavigationTreeViewProps<
  RootComponent extends React.ElementType = "ul",
  AdditionalProps = {},
> = OverrideProps<
  NavigationTreeViewTypeMap<AdditionalProps, RootComponent>,
  RootComponent
>;

export default NavigationTreeView;
