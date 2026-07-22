"use client";

import * as React from "react";
import { DbApiContext } from "../../providers/DbApiProvider";
import ContextError from "@/UI/utils/ContextError";
import { UseDbApiMethods } from "./apiMethods";
import DbStore, { DbStoreState } from "@/app/store/DbStore";
import {
  AnySelector,
  ExtractSelectorArgs,
  useMultiArgsSelector,
  useSelector,
} from "@/UI/internals/StoreManager";

export function useDbApi() {
  const context = React.useContext(DbApiContext);
  if (context == null) {
    throw new ContextError("useDbApi", "DbApiProvider");
  }

  return context;
}

export type DbSelectorApi<State = DbStoreState> = React.RefObject<{
  state: State;
}>;
export interface DbOutputSelector<State, Args, Result> {
  (dbApi: DbSelectorApi<State>, args?: Args): Result;
}

export const useDbSelector = <TSelector extends AnySelector>(
  dbApi: UseDbApiReturnValue,
  selector: TSelector,
  args?: ExtractSelectorArgs<TSelector>,
  equals?: <U = ReturnType<TSelector>>(a: U, b: U) => boolean,
): ReturnType<TSelector> =>
  useSelector(dbApi.current.store, selector, args, equals);

export const useDbMultiArgsSelector = <TSelector extends AnySelector>(
  dbApi: UseDbApiReturnValue,
  selector: TSelector,
  args: ExtractSelectorArgs<TSelector>[],
  equals?: <U = ReturnType<TSelector>>(a: U, b: U) => boolean,
): ReturnType<TSelector>[] =>
  useMultiArgsSelector(dbApi.current.store, selector, args, equals);

export interface UseDbApi extends UseDbApiMethods {
  state: DbStoreState;
  setState: DbStore["update"];
  store: DbStore;
  register: (methods: Partial<UseDbApiMethods>) => void;
}
export type UseDbApiReturnValue = React.RefObject<UseDbApi>;
