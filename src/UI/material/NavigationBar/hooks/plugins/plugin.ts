import { UseNavigationBarApiReturnValue } from "../useNavigationBarApi";
import { AnySelector, ExtractSelectorArgs } from "@/UI/internals/StoreManager";
import { useNavSelector } from "../utils/useNavSelector";
import { NavigationBarProps } from "../../Navigation";

export type ConvertPluginsIntoSignatures<
  TPlugins extends readonly NavigationBarPlugin[],
> = TPlugins extends readonly [plugin: infer TPlugin, ...otherPlugin: infer R]
  ? R extends readonly NavigationBarPlugin<any>[]
    ? TPlugin extends NavigationBarPlugin<infer TSignature>
      ? readonly [TSignature, ...ConvertPluginsIntoSignatures<R>]
      : never
    : never
  : [];

export type MergePluginsProperty<
  TPlugins extends readonly NavigationBarPlugin[],
  TProperty extends keyof NavigationBarAnyPluginSignature,
> = TPlugins extends readonly [
  plugin: infer P,
  ...otherPlugin: infer R extends readonly NavigationBarPlugin[],
]
  ? P extends NavigationBarPlugin<
      infer TSignature extends NavigationBarAnyPluginSignature
    >
    ? TSignature[TProperty] & MergePluginsProperty<R, TProperty>
    : {}
  : {};

export type NavigationBarAnyPluginSignature = {
  state: any;
  params: any;
  methods: any;
  events: any;
  dependencies: any;
};

export type NavigationBarPluginSignature<
  T extends {
    params: {};
    state: {};
    methods?: {};
    events?: {};
    dependencies?: readonly NavigationBarPlugin[];
  },
> = {
  /**
   * The raw properties that can be passed to the plugin.
   */
  params: T extends { params: {} } ? T["params"] : {};
  /**
   * The state is the mutable data that will actually be stored in the plugin state and can be accessed by other plugins.
   */
  state: T extends {
    state: {};
  }
    ? T["state"]
    : {};
  /**
   * The methods imperative that will be exposed to the user.
   * Accessed through the `navApiRef` property of the plugin.
   */
  methods: T extends {
    methods: {};
  }
    ? T["methods"]
    : {};
  events: T extends { events: {} } ? T["events"] : {};
  /**
   * Any plugins that this plugin depends on.
   */
  dependencies: T extends {
    dependencies: Array<any>;
  }
    ? T["dependencies"]
    : {};
};

export type NavigationBarPluginParamOptions<
  TSignature extends
    NavigationBarAnyPluginSignature = NavigationBarAnyPluginSignature,
> = {
  params: Required<TSignature["params"]>;
  navApiRef: UseNavigationBarApiReturnValue;
};

export type NavigationBarPlugin<
  TSignature extends
    NavigationBarAnyPluginSignature = NavigationBarAnyPluginSignature,
> = {
  /**
   * The main function of the plugin that will be executed by the Navigation Tree View.
   */
  (options: NavigationBarPluginParamOptions<TSignature>): void;
  /**
   * The initial state is computed.
   * It sets up the state for the first render.
   *
   * @param {TSignature["params"]} params - The parameters after being processed with the default values.
   * @returns {TSignature['state']} The initial state of the plugin.
   */
  initializeState?: (
    params: TSignature["params"],
    props: NavigationBarProps,
  ) => TSignature["state"];
  /**
   * An object that returns them after being processed with the default values.
   *
   * @returns {Required<TSignature["params"]>} The parameters after being processed with the default values.
   */
  getDefaultizedParams?: Partial<TSignature["params"]>;
  /**
   * The raw properties that can be passed to the plugin.
   */
  params: Record<keyof TSignature["params"], true>;
  dependencies?: readonly NavigationBarPlugin[];
};

export type InstanceUpdater<T, P = T> = T | ((prevState: P) => T);

/**
 * do not document.
 */
export const useNavPluginSelector = <Selector extends AnySelector>(
  navApiRef: UseNavigationBarApiReturnValue,
  selector: Selector,
  args?: ExtractSelectorArgs<Selector>,
  hardSelector: boolean = true,
): ReturnType<Selector> => {
  if (hardSelector) {
    return useNavSelector(navApiRef, selector, args);
  }

  return selector(navApiRef, args);
};
