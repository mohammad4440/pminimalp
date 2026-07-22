"use client";

import * as React from "react";
import navItemClasses, { NavItemClassKey } from "./navItemClasses";
import mergeClasses from "@/UI/utils/mergeClasses";
import NavItemContext from "../../contexts/NavItemContext";
import NavTreeItem from "../NavTreeItem";
import { NavItemTransitionGroupExpansionMode } from "../NavItemTransitionGroup";
import { useNavItemUtils } from "../useNavItemUtils";
import mergeProps from "@/UI/utils/mergeProps";
import { useNavigationBarApi } from "../../hooks/useNavigationBarApi";
import capitalize from "@/UI/utils/capitalize";
import { NavItemDef, NavItemDefId, NavItemDefStatus } from "./NavItem.types";
import { UseNavItemReturnValue } from "../../hooks/useNavItem";
import useSlotAndSlotProps from "@/UI/hooks/useSlotAndSlotProps";
import { NavigationBarSlotProps, NavigationBarSlots } from "../../Navigation";
import combineSxProps from "@/UI/utils/combineSxProps";
import useNavRootProps from "../../hooks/core/useNavRootProps";
import useNavState from "../../hooks/core/useNavState";

export function createNavItemClasses(
  itemDef: Required<Pick<NavItemDef, "variant" | "type">> &
    Omit<NavItemDefStatus, "isExternal">,
) {
  const {
    variant,
    type,
    isActive,
    isSelected,
    isExpanded,
    isDisabled,
    isLink,
    isLoading,
  } = itemDef;

  const rootClasses = [
    navItemClasses[`itemVariant${capitalize(variant)}` as NavItemClassKey],
    navItemClasses[`itemType${capitalize(type)}` as NavItemClassKey],
  ];

  return mergeClasses([
    ...(variant === "header"
      ? [navItemClasses.header, ...rootClasses]
      : [navItemClasses.item, ...rootClasses]),
    isActive && navItemClasses.active,
    isSelected && navItemClasses.selected,
    isExpanded && navItemClasses.expanded,
    isDisabled && navItemClasses.disabled,
    isLink && navItemClasses.link,
    isLoading && navItemClasses.loading,
  ]);
}

/**
 * This is the main `NavItem` component that generates the nav Item.
 *
 * The `NavItem` component must be within a `NavigationBar` component.
 *
 * @requires useNavRootProps Hook
 * @requires useNavState Hook
 * @requires useNavigationBarApi Hook
 */
const NavItem = (props: NavItemProps) => {
  const { itemId } = props;

  const {
    usePathname,
    ownerState: navigationBarOwnerState,
    activeColor,
    subActiveColor,
    disableAutoExpandActiveItems,
    disableAutoUnExpandUnActiveItems,
  } = useNavRootProps([
    "usePathname",
    "ownerState",
    "activeColor",
    "subActiveColor",
    "disableAutoExpandActiveItems",
    "disableAutoUnExpandUnActiveItems",
  ]);
  const navApiRef = useNavigationBarApi();

  const rootRef = React.useRef<HTMLLIElement | null>(null);
  const { status, item } = useNavItemUtils({
    itemId,
    rootRef,
    usePathname,
    navApiRef,
    disableAutoExpandActiveItems,
    disableAutoUnExpandUnActiveItems,
  });

  const {
    parentId,
    variant = "item",
    type = "root",
    component,
    href,
    externalTarget = "_blank",
    children: itemChildren,
    caption,
    disableIconOnDesktop,
    disableIconOnMobile,
    disableCaptionTooltip,
    slots,
    slotProps,
  } = item;

  const {
    isActive,
    isDisabled,
    isLoading,
    isExpanded,
    isExternal,
    isSelected,
  } = status;

  const { density, orientation, hideSubHeader } = useNavState([
    "density",
    "orientation",
    "hideSubHeader",
  ]);

  const selectionMode = navApiRef.current.getItemSelectionMode();
  const expansionMode = navApiRef.current.getItemExpansionMode();
  const expandedItemAnchorEl =
    navApiRef.current.getItemExpandedAnchorEl(itemId);

  const navItemOwnerState = {
    status,
    ...item,
  };
  /**
   * Item classes
   */
  const itemClasses = createNavItemClasses({
    variant,
    type,
    ...status,
  });

  /**
   * getRootProps
   */
  const getRootProps: UseNavItemReturnValue["getRootProps"] = ((
    externalProps = {} as any,
  ) => {
    return {
      ref: rootRef,
      component: "li",
      ...(isSelected && { "data-selected": isSelected }),
      ...(isExpanded && { "data-expanded": isExpanded }),
      ...(isDisabled && { "data-disabled": isDisabled }),
      ...(isActive && { "data-active": isActive }),
      ...(isLoading && { "data-loading": isLoading }),
      ownerState: navItemOwnerState,
      ...externalProps,
    };
  }) as UseNavItemReturnValue["getRootProps"];

  /**
   * getItemContainerProps
   */
  const getItemContainerProps: UseNavItemReturnValue["getItemContainerProps"] =
    ((externalProps = {} as any) => {
      const resolvedHref =
        component === "a" || typeof component === "function" ? href : undefined;

      return mergeProps([
        {
          variant,
          type,
          loading: isLoading,
          disableRipple: variant === "header",
          target: isExternal ? externalTarget : undefined,
          href: resolvedHref,
          component,
          hideSubHeader,
          expansionMode,
          orientation,
          density,
          activeColor,
          subActiveColor,
          className: itemClasses,
          ownerState: navItemOwnerState,
          onClick: (event: React.MouseEvent<any, MouseEvent>) => {
            navApiRef.current.setItemSelection(itemId, undefined, event);
            navApiRef.current.setItemExpansion(
              itemId,
              {
                anchorEl: event.currentTarget,
              },
              event,
            );

            if (expansionMode === "popper") {
              const resolvedParentId = parentId?.split(":").slice(1);

              resolvedParentId?.forEach((parentId) => {
                navApiRef.current.setItemExpansion(
                  parentId as string,
                  {
                    in: false,
                  },
                  event,
                );
              });
            }
          },
          onMouseEnter: (event: React.MouseEvent<any, MouseEvent>) => {
            if (expansionMode === "popper") {
              navApiRef.current.setItemExpansion(
                itemId,
                {
                  anchorEl: event.currentTarget,
                  in: true,
                },
                event,
              );
            }
          },
          onMouseLeave: (event: React.MouseEvent<any, MouseEvent>) => {
            if (expansionMode === "popper") {
              navApiRef.current.setItemExpansion(
                itemId,
                {
                  in: false,
                },
                event,
              );
            }
          },
        },
        externalProps as object,
      ]);
    }) as UseNavItemReturnValue["getItemContainerProps"];

  /**
   * getItemIconProps
   */
  const getItemIconProps: UseNavItemReturnValue["getItemIconProps"] = ((
    position: "start" | "end",
    externalProps = {} as any,
  ) => {
    const type = `${position}Icon` as "startIcon" | "endIcon";

    return {
      children: item?.[type],
      disableIconOnDesktop,
      disableIconOnMobile,
      position,
      density,
      ...externalProps,
    };
  }) as UseNavItemReturnValue["getItemIconProps"];

  const getItemElementContainerProps: UseNavItemReturnValue["getItemElementContainerProps"] =
    (externalProps = {} as any) => {
      return {
        variant,
        hideSubHeader,
        ...externalProps,
        sx: combineSxProps(
          density === "compact" &&
            item.type === "root" && { textAlign: "center" },
          orientation === "horizontal" && {
            [`& .${navItemClasses.element}`]: {
              whiteSpace: "nowrap",
            },
          },
          externalProps?.sx,
        ),
      };
    };

  /**
   * getItemCaptionProps
   */
  const getItemCaptionProps: UseNavItemReturnValue["getItemCaptionProps"] = ((
    externalProps = {} as any,
  ) => {
    return {
      disableCaptionTooltip,
      children: caption,
      ...externalProps,
    };
  }) as UseNavItemReturnValue["getItemCaptionProps"];

  /**
   * getCollapseIconProps
   */
  const getCollapseIconProps: UseNavItemReturnValue["getCollapseIconProps"] = ((
    externalProps = {} as any,
  ) => {
    return {
      expanded:
        expansionMode === "collapse" || variant === "header"
          ? isExpanded
          : type === "root" &&
            expansionMode === "popper" &&
            orientation === "horizontal",
      expandable: itemChildren?.length > 0,
      ...externalProps,
      sx: combineSxProps(
        orientation === "vertical" &&
          density === "compact" &&
          type === "root" &&
          variant === "item" && {
            position: "absolute",
            top: 11,
            right: 6,
          },
        externalProps?.sx,
      ),
    };
  }) as UseNavItemReturnValue["getCollapseIconProps"];

  /**
   * getTransitionGroupProps
   */
  const getTransitionGroupProps: UseNavItemReturnValue["getTransitionGroupProps"] =
    (<TransitionType extends NavItemTransitionGroupExpansionMode>(
      transitionType = (variant === "header" ? "collapse" : expansionMode) as
        | TransitionType
        | undefined,
      externalProps = {} as any,
    ) => {
      return mergeProps([
        {
          "aria-multiselectable": selectionMode === "multiple",
          variant,
          expansionMode: transitionType,
          orientation,
          children: itemChildren?.map((item, i) => (
            <NavItem key={i} {...props} itemId={item.id} />
          )),
          slotProps: {
            rootCollapse: {
              role: "group",
              in: isExpanded,
              unmountOnExit: variant === "item",
            },
            rootPopper: {
              role: "group",
              open: isExpanded,
              anchorEl: expandedItemAnchorEl,
              placement:
                type === "root" && orientation === "horizontal"
                  ? "bottom-start"
                  : "right",
              onMouseEnter: (event: React.MouseEvent<any, MouseEvent>) => {
                navApiRef.current.setItemExpansion(
                  itemId,
                  {
                    anchorEl: expandedItemAnchorEl,
                    in: true,
                  },
                  event,
                );
              },
              onMouseLeave: (event: React.MouseEvent<any, MouseEvent>) => {
                navApiRef.current.setItemExpansion(
                  itemId,
                  {
                    in: false,
                  },
                  event,
                );
              },
            },
            popperTransitionGroup: {
              sx:
                transitionType === "popper" && type === "sub"
                  ? {
                      marginLeft: 1.25,
                    }
                  : {},
            },
          },
        },
        externalProps,
      ]);
    }) as UseNavItemReturnValue["getTransitionGroupProps"];

  /**
   * context value
   */
  const navItemContextValue: UseNavItemReturnValue = React.useMemo(
    () => ({
      itemId,
      getRootProps,
      getItemContainerProps,
      getItemIconProps,
      getItemElementContainerProps,
      getItemCaptionProps,
      getCollapseIconProps,
      getTransitionGroupProps,
    }),
    [
      itemId,
      getRootProps,
      getItemContainerProps,
      getItemIconProps,
      getItemElementContainerProps,
      getItemCaptionProps,
      getCollapseIconProps,
      getTransitionGroupProps,
    ],
  );

  const [TreeItem, treeItemProps] = useSlotAndSlotProps({
    slot: props?.itemSlot,
    slotProps: props?.itemSlotProps,
    elementType: NavTreeItem,
    defaultProps: {
      itemId,
      slots,
      slotProps,
    },
    slotPropsResolverFnParams: [
      item,
      status,
      navItemContextValue,
      navigationBarOwnerState,
    ],
  });

  return (
    <NavItemContext.Provider value={navItemContextValue}>
      <TreeItem {...treeItemProps} />
    </NavItemContext.Provider>
  );
};

export interface NavItemProps {
  /**
   * The id of the item.
   * Must be unique.
   */
  itemId: NavItemDefId;
  /**
   * The item slot use to override the `NavTreeItem`.
   */
  itemSlot?: NavigationBarSlots["treeItem"];
  /**
   * Props forward to the `NavTreeItem` component.
   */
  itemSlotProps?: NavigationBarSlotProps["treeItem"];
}

export default NavItem;
