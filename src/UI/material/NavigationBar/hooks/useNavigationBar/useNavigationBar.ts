"use client";

import * as React from "react";
import EventManager, {
  EventListenerOptions,
} from "@/UI/internals/EventManager";
import NavigationBarStore, { NavStoreState } from "../../store";
import { NavigationBarPlugin } from "../plugins/plugin";
import {
  NAVIGATION_Bar_PLUGINS,
  NavPluginsParams,
} from "../../Navigation/NavigationBar.plugins";
import { NavigationBarProps } from "../../Navigation/NavigationBar.types";
import { useExtractPluginParamsFromProps } from "./extractPluginParamsFromProps";
import { prefixClass } from "@/UI/utils/generateUtilityClass";
import {
  UseNavigationBarApi,
  UseNavigationBarApiMethods,
  UseNavigationBarApiReturnValue,
} from "../useNavigationBarApi";
import { useNavApiMethod } from "../utils/useNavApiMethod";
import { NavEventListener, NavEvents } from "../../Navigation";
import { useNavControlStateInitialization } from "../core/useNavControlStateInitialization";
import { useNavPropsStateInitialization } from "../core/useNavPropsStateInitialization";
import { useNavPropsInstanceInitialization } from "../core/useNavPropsInstanceInitialization";
import { useNavigationBarPropsInitialization } from "../core/useNavPropsInitialization";
import { initialNavigationBarNavState } from "../../initialProps";

const isSyntheticEvent = (event: { isPropagationStopped: boolean }) => {
  return event.isPropagationStopped !== undefined;
};

let globalId = 0;

const useCreateNavApi = <TPlugins extends readonly NavigationBarPlugin[]>(
  params: UseNavigationBarParameters<TPlugins>,
): {
  navApiRef: UseNavigationBarApiReturnValue;
  pluginParams: NavPluginsParams;
} => {
  type ReturnValue = UseNavigationBarApiReturnValue;
  const { plugins, rootProps } = params;
  const pluginParams = useExtractPluginParamsFromProps(plugins, rootProps);

  const navApiRef = React.useRef(null) as unknown as ReturnValue;
  const state = {
    navigationBar: {
      rootProps: {
        ownerState: initialNavigationBarNavState,
      } as never,
      navState: initialNavigationBarNavState,
    },
    treeView: {},
  } as unknown as Required<NavStoreState>;

  if (navApiRef.current == null) {
    const register = (methods: Record<string, (...args: any) => void>) => {
      Object.keys(methods).forEach((methodName) => {
        const method = methods[methodName];
        const currentMethod = (navApiRef as React.RefObject<any>).current[
          methodName
        ];
        if (currentMethod?.spying === true) {
          currentMethod.target = method;
        } else {
          (navApiRef as React.RefObject<any>).current[methodName] = method;
        }
      });
    };

    plugins.forEach((plugin: NavigationBarPlugin) => {
      if (plugin.initializeState) {
        Object.assign(
          state.treeView,
          plugin.initializeState(pluginParams, rootProps),
        );
      }
    });

    navApiRef.current = {
      eventManager: new EventManager(),
      register,
    } as UseNavigationBarApi;

    globalId += 1;
  }

  const onStateChange = useNavControlStateInitialization(navApiRef);

  if (!navApiRef.current.state) {
    const Store = NavigationBarStore.create<NavStoreState, NavEvents>(state, {
      __cacheKey__: {
        id: `${prefixClass}-NavigationBar-cache-Id-${globalId}`,
      },
      onStateChange,
      onUpdate: ({ newState }) => {
        navApiRef.current.state = newState;
      },
    });

    navApiRef.current.store = Store;
    navApiRef.current.setState = Store.update;
  }

  return { navApiRef, pluginParams };
};

/**
 * This main hook that creates the store, plugins and other features for navigation tree-view.
 *
 * @param plugins All the plugins that will be used in the navigation tree-view.
 * @param rootProps The NavigationBar rootProps.
 * @returns `navApiRef` api.
 */
export const useNavigationBar = <
  TPlugins extends readonly NavigationBarPlugin[],
>(
  params: UseNavigationBarParameters<TPlugins>,
): UseNavigationBarApiReturnValue => {
  const { plugins, rootProps } = params;
  const { navApiRef, pluginParams } = useCreateNavApi(params);

  const publishEvent = React.useCallback(
    (...args: any) => {
      const [name, params, event = {}] = args;
      if (isSyntheticEvent(event) && event.isPropagationStopped()) {
        return;
      }
      navApiRef.current.eventManager.emit(name, params, event);
    },
    [navApiRef],
  );

  const subscribeEvent = React.useCallback(
    (
      eventName: string,
      handler: NavEventListener<any>,
      options: EventListenerOptions,
    ) => {
      navApiRef.current.eventManager.on(eventName, handler, options);
      return () => {
        navApiRef.current.eventManager.removeListener(eventName, handler);
      };
    },
    [navApiRef],
  );

  useNavApiMethod(navApiRef, {
    publishEvent,
    subscribeEvent,
  } as UseNavigationBarApiMethods);

  useNavPropsInstanceInitialization(navApiRef, rootProps);
  useNavPropsStateInitialization(navApiRef, rootProps);
  useNavigationBarPropsInitialization(navApiRef, rootProps);

  plugins.forEach((plugin) => {
    plugin({
      params: pluginParams,
      navApiRef: navApiRef as unknown as UseNavigationBarApiReturnValue,
    });
  });

  return navApiRef;
};

export interface UseNavigationBarParameters<
  TPlugins extends
    readonly NavigationBarPlugin[] = typeof NAVIGATION_Bar_PLUGINS,
> {
  plugins: TPlugins;
  rootProps: NavigationBarProps;
}
