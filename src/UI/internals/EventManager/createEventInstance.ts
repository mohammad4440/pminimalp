import * as React from "react";
import { FinalizationRegistryBasedCleanupTracking } from "./cleanupTracking/FinalizationRegistryBasedCleanupTracking";
import { TimerBasedCleanupTracking } from "./cleanupTracking/TimerBasedCleanupTracking";
import {
  UnregisterToken,
  UnsubscribeFn,
} from "./cleanupTracking/CleanupTracking";
import { EventListenerOptions } from "./EventManager";

// We use class to make it easier to detect in heap snapshots by name
class ObjectToBeRetainedByReact {
  static create() {
    return new ObjectToBeRetainedByReact();
  }
}
const registryContainer = {
  current: createRegistry(),
};
let cleanupTokensCounter = 0;

export function useEventInstance(
  instance,
  eventName: string,
  handler: (...args: any) => void,
  options?: EventListenerOptions
) {
  const objectRetainedByReact = React.useState(
    ObjectToBeRetainedByReact.create
  )[0];
  const subscription = React.useRef<UnsubscribeFn>(null);
  const handlerRef = React.useRef<(...args: any) => void>(null);
  handlerRef.current = handler;
  const cleanupTokenRef = React.useRef<UnregisterToken>(null);

  if (!subscription.current && handlerRef.current) {
    const enhancedHandler = (...args: any) => {
      handlerRef.current?.(...args);
    };

    subscription.current = instance.subscribeEvent(
      eventName,
      enhancedHandler,
      options
    );

    cleanupTokensCounter += 1;
    cleanupTokenRef.current = {
      cleanupToken: cleanupTokensCounter,
    };

    registryContainer.current.register(
      objectRetainedByReact,
      // The callback below will be called once this reference stops being retained
      () => {
        subscription.current?.();
        subscription.current = null;
        cleanupTokenRef.current = null;
      },
      cleanupTokenRef.current
    );
  } else if (!handlerRef.current && subscription.current) {
    subscription.current();
    subscription.current = null;
    if (cleanupTokenRef.current) {
      registryContainer.current.unregister(cleanupTokenRef.current);
      cleanupTokenRef.current = null;
    }
  }
  React.useEffect(() => {
    if (!subscription.current && handlerRef.current) {
      const enhancedHandler = (...args: any) => {
        handlerRef.current?.(...args);
      };
      subscription.current = instance.subscribeEvent(
        eventName,
        enhancedHandler,
        options
      );
    }
    if (cleanupTokenRef.current && registryContainer.current) {
      // If the effect was called, it means that this render was committed
      // so we can trust the cleanup function to remove the listener.
      registryContainer.current.unregister(cleanupTokenRef.current);
      cleanupTokenRef.current = null;
    }
    return () => {
      subscription.current?.();
      subscription.current = null;
    };
  }, [instance, eventName, options]);
}
const OPTIONS_IS_FIRST: EventListenerOptions = {
  isFirst: true,
};
export function useEventPriority(
  instance,
  eventName: string,
  handler: (...args: any) => void
) {
  useEventInstance(instance, eventName, handler, OPTIONS_IS_FIRST);
}

// TODO: move to @mui/x-data-grid/internals
// eslint-disable-next-line @typescript-eslint/naming-convention
export function unstable_resetCleanupTracking() {
  registryContainer.current?.reset();
  registryContainer.current = createRegistry();
}

// eslint-disable-next-line @typescript-eslint/naming-convention
export const internal_registryContainer = registryContainer;
function createRegistry() {
  return typeof FinalizationRegistry !== "undefined"
    ? new FinalizationRegistryBasedCleanupTracking()
    : new TimerBasedCleanupTracking();
}
