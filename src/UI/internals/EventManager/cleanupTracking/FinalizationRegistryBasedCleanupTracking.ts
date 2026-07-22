import {
  CleanupTracking,
  UnregisterToken,
  UnsubscribeFn,
} from "./CleanupTracking";

export class FinalizationRegistryBasedCleanupTracking
  implements CleanupTracking
{
  registry: FinalizationRegistry<UnsubscribeFn>;

  constructor() {
    this.registry = new FinalizationRegistry((unsubscribe) => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
    });
  }
  register(
    object: any,
    unsubscribe: UnsubscribeFn,
    unregisterToken: UnregisterToken
  ) {
    this.registry.register(object, unsubscribe, unregisterToken);
  }
  unregister(unregisterToken: UnregisterToken) {
    this.registry.unregister(unregisterToken);
  }

  // eslint-disable-next-line class-methods-use-this
  reset() {}
}
