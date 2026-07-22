import {
  CleanupTracking,
  UnregisterToken,
  UnsubscribeFn,
} from "./CleanupTracking";

// If no effect ran after this amount of time, we assume that the render was not committed by React
const CLEANUP_TIMER_LOOP_MILLIS = 1000;
export class TimerBasedCleanupTracking implements CleanupTracking {
  timeouts?: Map<number, NodeJS.Timeout> | undefined;
  cleanupTimeout: number;

  constructor(timeout: number = CLEANUP_TIMER_LOOP_MILLIS) {
    this.timeouts = new Map();
    this.cleanupTimeout = CLEANUP_TIMER_LOOP_MILLIS;
    this.cleanupTimeout = timeout;
  }
  register(
    object: any,
    unsubscribe: UnsubscribeFn,
    unregisterToken: UnregisterToken
  ) {
    if (!this.timeouts) {
      this.timeouts = new Map();
    }
    const timeout = setTimeout(() => {
      if (typeof unsubscribe === "function") {
        unsubscribe();
      }
      this.timeouts?.delete(unregisterToken.cleanupToken);
    }, this.cleanupTimeout);
    this.timeouts.set(unregisterToken.cleanupToken, timeout);
  }
  unregister(unregisterToken: UnregisterToken) {
    const timeout = this.timeouts?.get(unregisterToken.cleanupToken);
    if (timeout) {
      this.timeouts?.delete(unregisterToken.cleanupToken);
      clearTimeout(timeout);
    }
  }
  reset() {
    if (this.timeouts) {
      this.timeouts.forEach((value, key) => {
        this.unregister({
          cleanupToken: key,
        });
      });
      this.timeouts = undefined;
    }
  }
}
