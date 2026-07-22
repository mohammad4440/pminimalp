"use client";

import * as React from "react";
import { UseNavigationBarApiReturnValue } from "../useNavigationBarApi";
import { NavStoreState } from "../../store";
import { NavigationBarProps } from "../../Navigation/NavigationBar.types";
import useTheme from "@/UI/styles/useTheme";
import useMediaQuery from "@/UI/hooks/useMediaQuery";
import { navigationBarNavStateKey } from "../../initialProps";
import capitalize from "@/UI/utils/capitalize";
import { navStateSelector } from "./useNavState";

type NavState = NavStoreState["navigationBar"]["navState"];

export function useNavPropsStateInitialization(
  navApiRef: UseNavigationBarApiReturnValue,
  props: NavigationBarProps,
) {
  const isInitialized = React.useRef(false);

  const theme = useTheme();
  const mobileMode = useMediaQuery(
    props?.mobileModeQuery
      ? props.mobileModeQuery(theme)
      : (theme) => theme.breakpoints.down("lg"),
  );

  const setNavState = <TKey extends keyof NavState>(
    key: TKey,
    value: NavState[TKey],
  ) => {
    const methodKey = `set${capitalize(key, true)}`;
    const currentValue = navStateSelector(navApiRef, key);

    if (currentValue !== value) {
      (navApiRef.current as Record<string, any>)[methodKey](value);
    }
  };

  if (!isInitialized.current) {
    navigationBarNavStateKey.forEach((navStateKey) => {
      const propsInitial = (props.initialState as Record<string, any>)?.[
        navStateKey
      ];
      const propsValue = (props as Record<string, any>)[navStateKey];

      if (propsValue !== undefined) {
        setNavState(navStateKey as keyof NavState, propsValue);
      } else if (propsInitial !== undefined) {
        setNavState(navStateKey as keyof NavState, propsInitial);
      }
    });

    isInitialized.current = true;
  }

  React.useEffect(() => {
    navigationBarNavStateKey.forEach((navStateKey) => {
      const propsValue = (props as Record<string, any>)[navStateKey];
      if (propsValue !== undefined) {
        setNavState(navStateKey as keyof NavState, propsValue);
      }
    });
  }, [props]);

  React.useEffect(() => {
    if (!props?.disableAutoOperationsOnMobileMode) {
      if (mobileMode) {
        setNavState("orientation", "vertical");
        setNavState("density", "comfortable");
        setNavState("hideSubHeader", false);
      } else {
        setNavState("density", props?.density ?? "comfortable");
        setNavState("orientation", props?.orientation ?? "vertical");
        setNavState("hideSubHeader", Boolean(props?.hideSubHeader));
      }
    }
  }, [
    mobileMode,
    props?.disableAutoOperationsOnMobileMode,
    props?.density,
    props?.hideSubHeader,
  ]);
}
