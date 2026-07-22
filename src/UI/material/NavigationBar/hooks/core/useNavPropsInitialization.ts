"use client";

import * as React from "react";
import { UseNavigationBarApiReturnValue } from "../useNavigationBarApi";
import {
  NavigationBarOwnerState,
  NavigationBarProps,
} from "../../Navigation/NavigationBar.types";
import { useNavigationBarUtilityClasses } from "../../Navigation";
import { prefixClassUPC } from "@/UI/utils/generateUtilityClass";
import { NavStoreState } from "../../store/NavigationBarStore";
import { navStateSelector } from "./useNavState";
import { useFirstRender } from "../utils/useFirstRender";
import { useNavSelector } from "../utils";

export function useNavigationBarPropsInitialization(
  navApiRef: UseNavigationBarApiReturnValue,
  props: NavigationBarProps,
) {
  const navState = useNavSelector(navApiRef, navStateSelector);
  const ownerState = { ...props, ...navState } as NavigationBarOwnerState;

  const classes = useNavigationBarUtilityClasses(ownerState);

  const rootProps = {
    usePathname: () => {
      console.error(
        `${prefixClassUPC}: NavigationBar \`usePathname\` prop was not implemented.`,
      );
      return "";
    },
    items: [],
    ...(ownerState as Partial<NavigationBarProps>),
    classes,
    ownerState,
  };

  useFirstRender(() => {
    navApiRef.current.setState((state: NavStoreState) => {
      state.navigationBar.rootProps = rootProps;
    });
  });

  React.useEffect(() => {
    navApiRef.current.setState((state: NavStoreState) => {
      state.navigationBar.rootProps = rootProps;
    });
  }, [props, navState]);
}
