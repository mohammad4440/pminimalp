"use client";

import { navigationBarNavStateKey } from "../../initialProps";
import { NavigationBarProps } from "../../Navigation/NavigationBar.types";
import { UseNavigationBarApiReturnValue } from "../useNavigationBarApi";
import capitalize from "@/UI/utils/capitalize";
import { InstanceUpdater } from "../plugins";
import { NavStoreState } from "../../store";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import { useNavApiMethod } from "../utils/useNavApiMethod";
import { NavEvents } from "../../Navigation";
import { navStateSelector } from "./useNavState";

export function useNavPropsInstanceInitialization(
  navApiRef: UseNavigationBarApiReturnValue,
  props: NavigationBarProps,
) {
  const navInstance = {} as Record<string, any>;

  navigationBarNavStateKey.forEach((key) => {
    const instanceKey = `set${capitalize(key, true)}`;
    const changeKey = `on${capitalize(key, true)}Change`;
    const eventName = `${key}Change` as NavEvents;

    navApiRef.current.registerControlState({
      changeEvent: eventName,
      stateId: key,
      stateSelector: (navApiRef) => navStateSelector(navApiRef, key),
      propModel: (props as Record<string, any>)[key],
      propOnChange: (props as Record<string, any>)[changeKey],
    });

    navInstance[instanceKey] = (updater: InstanceUpdater<any>) => {
      navApiRef.current.setState((state: NavStoreState) => {
        const value = resolveMaybeFn(
          updater,
          state.navigationBar.navState[key],
        );
        
        (state.navigationBar.rootProps.ownerState as Record<string, any>)[key] =
          value;
        (state.navigationBar.navState as Record<string, any>)[key] = value;
      }, eventName);
    };
  });

  useNavApiMethod(navApiRef, navInstance as any);
}

type NavigationBarNavState = NavStoreState["navigationBar"]["navState"];

export type NavInstance = {
  [K in keyof NavigationBarNavState as `set${Capitalize<K>}`]: (
    updater: InstanceUpdater<NavigationBarNavState[K]>,
  ) => void;
};
