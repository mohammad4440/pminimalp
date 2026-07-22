import {
  NavDensity,
  NavigationBarControllableProps,
  NavOrientation,
} from "./NavigationBar.types";
import { NavPluginsEvents, NavStoreState } from "../store/NavigationBarStore";
import { NavOutputSelector, UseNavigationBarApiReturnValue } from "../hooks";

export interface NavControlledStateEventLookup {
  /**
   * Fired when the orientation changes.
   */
  orientationChange: {
    params: NavOrientation;
  };
  /**
   * Fired when the density changes.
   */
  densityChange: {
    params: NavDensity;
  };
  /**
   * Fired when the width changes.
   */
  widthChange: {
    params: Record<NavDensity, number>;
  };
  /**
   * Fired when the height changes.
   */
  heightChange: {
    params: Record<NavDensity, number>;
  };
  /**
   * Fired when the hideSubHeader changes.
   */
  hideSubHeaderChange: {
    params: boolean;
  };
}

export type NavEventLookup = NavPluginsEvents & NavControlledStateEventLookup;

export type NavEvents = keyof NavEventLookup;

export type NavEventListener<E extends NavEvents> = (
  params: NavEventLookup[E]["params"],
  navApiRef: UseNavigationBarApiReturnValue,
) => void;

export interface NavControlStateItem<E extends NavEvents, TArgs> {
  changeEvent: E;
  stateId: string;
  stateSelector: NavOutputSelector<
    NavStoreState,
    TArgs,
    NavEventLookup[E]["params"]
  >;
  propModel?: NavEventLookup[E]["params"];
  propOnChange?: (
    model: NavEventLookup[E]["params"],
    navApiRef: UseNavigationBarApiReturnValue,
    event?: React.SyntheticEvent,
  ) => void;
}
