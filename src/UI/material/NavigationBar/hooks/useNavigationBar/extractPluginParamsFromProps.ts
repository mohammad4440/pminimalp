"use strict";

import React from "react";
import { NavPluginsParams } from "../../Navigation/NavigationBar.plugins";
import { NavigationBarProps } from "../../Navigation/NavigationBar.types";
import {
  NavigationBarAnyPluginSignature,
  NavigationBarPlugin,
} from "../plugins/plugin";
import { useFirstRender } from "../utils";

export function useExtractPluginParamsFromProps(
  plugins: readonly NavigationBarPlugin<NavigationBarAnyPluginSignature>[],
  props: NavigationBarProps,
): NavPluginsParams {
  const paramsLookup = {} as Record<string, any>;
  plugins.forEach((plugin) => {
    Object.keys(plugin.params).forEach((param) => {
      paramsLookup[param] = true;
    });
  });

  const pluginsDefaultParams = React.useRef({} as Record<string, any>);
  const pluginParams = {} as Record<string, any>;

  useFirstRender(() => {
    plugins.forEach((plugin) => {
      if (plugin.getDefaultizedParams) {
        Object.assign(
          pluginsDefaultParams.current,
          plugin.getDefaultizedParams,
        );
      }
    });
  });

  Object.keys(props).forEach((propName) => {
    const prop = props[propName as keyof NavigationBarProps];
    if (paramsLookup[propName]) {
      pluginParams[propName] = prop;
    } else {
      pluginParams[propName] = pluginsDefaultParams.current[propName];
    }
  });

  return pluginParams as NavPluginsParams
}
