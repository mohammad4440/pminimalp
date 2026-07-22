"use client";

import * as React from "react";
import { useNavItem, UseNavItemReturnValue } from "../../hooks/useNavItem";
import NavItemRoot, { NavItemRootProps } from "../NavItemRoot";
import NavItemContainer from "../NavItemContainer";
import NavItemIcon from "../NavItemIcon";
import NavItemElementContainer from "../NavItemElementContainer";
import NavItemElement from "../NavItemElement";
import NavItemCaption from "../NavItemCaption";
import NavItemCaptionIcon from "../NavItemCaptionIcon";
import NavItemCollapseIcon from "../NavItemCollapseIcon";
import NavItemTransitionGroup from "../NavItemTransitionGroup";
import {
  NavItemDefId,
  NavItemDefOwnerState,
  NavItemDefSlotsAndSlotProps,
} from "../NavItem/NavItem.types";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import useNavState from "../../hooks/core/useNavState";
import {
  useNavigationBarApi,
  UseNavigationBarApiReturnValue,
} from "../../hooks/useNavigationBarApi";
import useThemeProps from "@/UI/styles/useThemeProps";
import { NavItemComponentName } from "../NavItem/navItemClasses";

/**
 * The default NavItem.
 * @requires useNavState
 * @requires useNavigationBarApi
 */
const NavTreeItem = (inProps: NavTreeItemProps) => {
  const props = useThemeProps({
    name: NavItemComponentName,
    props: inProps,
  });

  const { itemId, slots = {}, slotProps = {}, ...other } = props;

  const { orientation, density } = useNavState(["orientation", "density"]);
  const navApiRef = useNavigationBarApi();

  const item = navApiRef.current.getItem(itemId);
  const status = navApiRef.current.getItemStatus(itemId);

  const navItemContextValue = useNavItem();
  const {
    getRootProps,
    getItemContainerProps,
    getItemIconProps,
    getItemElementContainerProps,
    getItemCaptionProps,
    getCollapseIconProps,
    getTransitionGroupProps,
  } = navItemContextValue;

  /** resolvers */
  const ownerState = { ...item, status } as NavItemDefOwnerState;
  const slotPropsResolverFnParams = [
    ownerState,
    navItemContextValue,
    navApiRef,
  ] as [
    ownerState: NavItemDefOwnerState,
    contextValue: UseNavItemReturnValue,
    navApiRef: UseNavigationBarApiReturnValue,
  ];

  /**
   * main
   */
  const [ItemRoot, itemRootProps] = useSlotAndSlotProps({
    slot: slots?.root,
    slotProps: slotProps?.root,
    elementType: NavItemRoot,
    defaultProps: getRootProps(other),
    slotPropsResolverFnParams,
  });
  const [ItemContainer, itemContainerProps] = useSlotAndSlotProps({
    slot: slots?.[item.variant as "item" | "header"],
    slotProps: slotProps?.[item.variant as "item" | "header"],
    elementType: NavItemContainer,
    defaultProps: getItemContainerProps(),
    slotPropsResolverFnParams,
  });

  /**
   * icons
   */
  const [ItemStartIcon, itemStartIconProps] = useSlotAndSlotProps({
    slot: slots?.startIcon,
    slotProps: slotProps?.startIcon,
    elementType: NavItemIcon,
    defaultProps: getItemIconProps("start"),
    slotPropsResolverFnParams,
  });
  const [ItemEndIcon, itemEndIconProps] = useSlotAndSlotProps({
    slot: slots?.endIcon,
    slotProps: slotProps?.endIcon,
    elementType: NavItemIcon,
    defaultProps: getItemIconProps("end"),
    slotPropsResolverFnParams,
  });

  /**
   * elements
   */
  const [ItemElementContainer, itemElementContainerProps] = useSlotAndSlotProps(
    {
      slot: slots?.elementContainer,
      slotProps: slotProps?.elementContainer,
      elementType: NavItemElementContainer,
      defaultProps: getItemElementContainerProps(),
      slotPropsResolverFnParams,
    },
  );
  const [ItemElement, itemElementProps] = useSlotAndSlotProps({
    slot: slots?.element,
    slotProps: slotProps?.element,
    elementType: NavItemElement,
    slotPropsResolverFnParams,
  });

  /**
   * caption
   */
  const [ItemCaption, itemCaptionProps] = useSlotAndSlotProps({
    slot: slots?.caption,
    slotProps: slotProps?.caption,
    elementType: NavItemCaption,
    defaultProps: getItemCaptionProps(),
    slotPropsResolverFnParams,
  });
  const [ItemCaptionIcon, itemCaptionIconProps] = useSlotAndSlotProps({
    slot: slots?.captionIcon,
    slotProps: slotProps?.captionIcon,
    elementType: NavItemCaptionIcon,
    defaultProps: {
      captionText: item?.caption as string,
    },
    slotPropsResolverFnParams,
  });

  /**
   * collapse and transition
   */
  const [ItemCollapseIcon, itemCollapseIconProps] = useSlotAndSlotProps({
    slot: slots?.collapseIcon,
    slotProps: slotProps?.collapseIcon,
    elementType: NavItemCollapseIcon,
    defaultProps: getCollapseIconProps(),
    slotPropsResolverFnParams,
  });
  const [ItemTransitionGroup, itemTransitionGroupProps] = useSlotAndSlotProps({
    slot: slots?.transitionGroup,
    slotProps: slotProps?.transitionGroup,
    elementType: NavItemTransitionGroup,
    defaultProps: getTransitionGroupProps(),
    slotPropsResolverFnParams,
  });

  return (
    <ItemRoot {...itemRootProps}>
      <ItemContainer {...(itemContainerProps as object)}>
        <ItemStartIcon {...itemStartIconProps} />

        <ItemElementContainer {...itemElementContainerProps}>
          <ItemElement {...itemElementProps}>{item?.element}</ItemElement>
          {item?.caption &&
            orientation === "vertical" &&
            density === "comfortable" && (
              <ItemCaption {...itemCaptionProps}>{item?.caption}</ItemCaption>
            )}
        </ItemElementContainer>

        <ItemEndIcon {...itemEndIconProps} />

        {item?.caption &&
          (orientation === "horizontal" || density === "compact") && (
            <ItemCaptionIcon {...itemCaptionIconProps} />
          )}

        {item?.children && <ItemCollapseIcon {...itemCollapseIconProps} />}
      </ItemContainer>

      {item?.children && <ItemTransitionGroup {...itemTransitionGroupProps} />}
    </ItemRoot>
  );
};

export interface NavTreeItemProps
  extends NavItemRootProps,
    NavItemDefSlotsAndSlotProps {
  /**
   * The id of item.
   */
  itemId: NavItemDefId;
}

export default NavTreeItem;
