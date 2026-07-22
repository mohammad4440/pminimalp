"use client";

import * as React from "react";
import {
  StoreManagerOnStateChangeParams,
  StoreManagerOptions,
  StoreState,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../store";
import {
  NavControlStateItem,
  NavEvents,
} from "../../Navigation/navigationBarEvents";
import {
  UseNavigationBarApiMethods,
  UseNavigationBarApiReturnValue,
} from "../useNavigationBarApi";
import { useNavApiMethod } from "../utils/useNavApiMethod";

export interface UseNavControlStateInitializationReturnFnParams
  extends StoreManagerOnStateChangeParams<
    StoreState<NavStoreState>,
    NavEvents
  > {
  updatedState: NavStoreState;
}

export function useNavControlStateInitialization(
  navApiRef: UseNavigationBarApiReturnValue,
): StoreManagerOptions<StoreState<NavStoreState>, NavEvents>["onStateChange"] {
  const controlStateMapRef = React.useRef(
    new Map<NavEvents, NavControlStateItem<NavEvents, any>>(),
  );

  const registerControlState: UseNavigationBarApiMethods["registerControlState"] =
    React.useCallback((controlStateItem) => {
      controlStateMapRef.current.set(
        controlStateItem.changeEvent,
        controlStateItem as NavControlStateItem<any, any>,
      );
    }, []);

  useNavApiMethod(navApiRef, { registerControlState });

  return ({ newState, updateStateArgs: changeEventName, ignoreSetState }) => {
    if (!changeEventName) {
      return;
    }
    const controlState = controlStateMapRef.current.get(changeEventName);
    if (!controlState) {
      return;
    }

    let hasStateIgnored = false;
    const apiRefWithNewState = {
      current: {
        state: newState,
      },
    };

    const oldModel = controlState.stateSelector(navApiRef);
    const newModel = controlState.stateSelector(apiRefWithNewState);

    if (newModel === oldModel) {
      return;
    }

    const hasPropChanged = newModel !== controlState.propModel;
    const hasControlled =
      controlState.propModel !== undefined && hasPropChanged;

    // The state is controlled, the prop should always win
    if (hasControlled) {
      hasStateIgnored = ignoreSetState();
    }

    if (controlState.propOnChange && hasPropChanged) {
      controlState.propOnChange(newModel, navApiRef);
    }
    if (!hasStateIgnored) {
      navApiRef.current.publishEvent(changeEventName, newModel);
    }
  };
}
