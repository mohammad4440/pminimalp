"use client";

import * as React from "react";
import DbStore, {
  DbStoreState,
  initialDbStoreState,
} from "@/app/store/DbStore";
import { UseDbApi, UseDbApiReturnValue } from "./useDbApi";

let globalId = 0;
export function useDbApiInitialization() {
  const apiRef = React.useRef(null) as unknown as UseDbApiReturnValue;

  if (apiRef.current == null) {
    const state: DbStoreState = {
      ...initialDbStoreState,
      cacheKey: {
        id: `Dashboard-store-cache-Id-${globalId}`,
      },
    };

    const register = (methods: Record<string, (...args: any) => void>) => {
      Object.keys(methods).forEach((methodName) => {
        const method = methods[methodName];
        const currentMethod = (apiRef.current as Record<string, any>)[
          methodName
        ];

        if (currentMethod?.spying === true) {
          currentMethod.target = method;
        } else {
          (apiRef.current as Record<string, any>)[methodName] = method;
        }
      });
    };

    const Store = DbStore.create(state, {
      onUpdate: ({ newState }) => {
        apiRef.current.state = newState;
      },
    });

    apiRef.current = {
      state,
      setState: Store.update,
      store: Store,
      register,
    } as UseDbApi;

    globalId += 1;
  }

  return apiRef;
}
