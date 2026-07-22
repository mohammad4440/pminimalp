"use client";

import * as React from "react";
import NavApiContext from "../contexts/NavApiContext";
import ContextError from "@/UI/utils/ContextError";
import NavigationBarStore, {
  NavPluginsMethods,
  NavStoreState,
} from "../store/NavigationBarStore";
import EventManager from "@/UI/internals/EventManager";
import {
  NavControlStateItem,
  NavEventListener,
  NavEventLookup,
  NavEvents,
} from "../Navigation/navigationBarEvents";
import { NavInstance } from "./core/useNavPropsInstanceInitialization";
import { NavOutputSelector } from "./utils/useNavSelector";

export interface UseNavigationBarApiMethodsOverrides {}

export interface UseNavigationBarApiMethods
  extends NavPluginsMethods,
    NavInstance,
    UseNavigationBarApiMethodsOverrides {
  /**
   * Use to subscribe and event.
   *
   * @param {string} eventName Name of the event to publish.
   * @param {React.EventHandler<any>} handler Event handler to call when the event is published.
   * @param {EventListenerOptions} options - Optional options forwards to EventManager.
   * @returns Cleanup function.
   */
  subscribeEvent: <E extends keyof NavEventLookup>(
    eventName: E,
    handler: NavEventListener<E>,
    options?: EventListenerOptions,
  ) => () => void;
  /**
   * Use to publish an event.
   *
   * @param {string} eventName Name of the event to publish.
   * @param {NavEventLookup} params The params to publish with the event.
   * @param {React.EventHandler<any>} event The event to publish with the event.
   */
  publishEvent: <E extends keyof NavEventLookup>(
    eventName: E,
    params: NavEventLookup[E]["params"],
    event?: React.EventHandler<any>,
  ) => void;
  registerControlState: <E extends NavEvents, TArgs>(
    controlState: NavControlStateItem<E, TArgs>,
  ) => void;
}

export interface UseNavigationBarApi extends UseNavigationBarApiMethods {
  state: NavigationBarStore["state"];
  /**
   * The store of NavigationBar.
   */
  store: NavigationBarStore;
  setState: NavigationBarStore["update"];
  eventManager: EventManager;
  register: (methods: Partial<UseNavigationBarApiMethods>) => void;
}

export type UseNavigationBarApiReturnValue =
  React.RefObject<UseNavigationBarApi>;

/**
 * Custom hook to access the store and other api methods of NavigationBar.
 */
export function useNavigationBarApi(): UseNavigationBarApiReturnValue {
  const context = React.useContext(NavApiContext);

  if (context == null) {
    throw new ContextError("useNavigationBarApi", "NavigationBar");
  }

  return context as unknown as UseNavigationBarApiReturnValue;
}
