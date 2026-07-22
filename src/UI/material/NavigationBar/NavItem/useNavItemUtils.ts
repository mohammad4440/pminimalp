"use client";

import * as React from "react";
import {
  NavItemDef,
  NavItemDefId,
  NavItemDefSlotsAndSlotProps,
  NavItemDefStatus,
} from "./NavItem/NavItem.types";
import { NavigationBarOwnProps } from "../Navigation/NavigationBar.types";
import { UseNavigationBarApiReturnValue } from "../hooks";
import { UseNavItemActiveParameters } from "../hooks/plugins/useNavItemActive";

export const useNavItemUtils = ({
  itemId,
  usePathname,
  disableAutoExpandActiveItems,
  disableAutoUnExpandUnActiveItems,
  navApiRef,
  rootRef,
}: UseNavItemUtilsParameters): UseNavItemUtilsReturnValue => {
  const pathName = usePathname();
  const pathNameRef = React.useRef(pathName);

  const item = navApiRef.current.getItem(itemId);
  const status = navApiRef.current.getItemStatus(itemId);
  const expansionMode = navApiRef.current.getItemExpansionMode();

  React.useEffect(() => {
    navApiRef.current.setState((state) => {
      state.treeView.pathName = pathName;
    });
  }, [pathName]);

  /**
   * toggle expand active item, on expansionMode="collapse" or active item change
   */
  React.useEffect(() => {
    if (
      item.variant === "item" &&
      status.isActive &&
      expansionMode === "collapse" &&
      item?.children?.length &&
      !disableAutoExpandActiveItems
    ) {
      navApiRef.current.setItemExpansion(itemId, {
        in: true,
      });
    }

    if (
      item.variant === "item" &&
      expansionMode === "popper" &&
      status.isExpanded
    ) {
      navApiRef.current.setItemExpansion(itemId, {
        in: false,
      });
    }
  }, [expansionMode, status.isActive, disableAutoExpandActiveItems]);

  /**
   * auto unExpand unActive item
   */
  React.useEffect(() => {
    if (
      item.variant === "item" &&
      status.isExpanded &&
      !status.isActive &&
      !disableAutoUnExpandUnActiveItems
    ) {
      const hasPathNameChanged = pathNameRef.current !== pathName;

      if (hasPathNameChanged) {
        navApiRef.current.setItemExpansion(itemId, {
          in: false,
        });
        pathNameRef.current = pathName;
      }
    }
  }, [pathName, disableAutoUnExpandUnActiveItems]);

  const resolvedItem = {
    ...item,
    ref: rootRef,
    component:
      item?.component ??
      ((status.isLink && item.variant === "item"
        ? "a"
        : "div") as React.ElementType),
  };

  return {
    item: resolvedItem as Required<NavItemDef>,
    status,
  };
};

export interface UseNavItemUtilsParameters
  extends Pick<NavigationBarOwnProps, "usePathname">,
    Pick<
      UseNavItemActiveParameters,
      "disableAutoExpandActiveItems" | "disableAutoUnExpandUnActiveItems"
    > {
  itemId: NavItemDefId;
  navApiRef: UseNavigationBarApiReturnValue;
  rootRef: React.RefObject<HTMLLIElement | null>;
}

export type UseNavItemUtilsReturnValue = NavItemDefSlotsAndSlotProps & {
  status: NavItemDefStatus;
  item: Required<NavItemDef>;
};
