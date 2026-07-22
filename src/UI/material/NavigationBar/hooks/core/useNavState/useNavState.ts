"use client";

import {
  useNavSelector,
  useNavMultiArgsSelector,
} from "../../utils/useNavSelector";
import { useNavigationBarApi } from "../../useNavigationBarApi";
import { navStateSelector } from "./useNavState.selectors";
import { NavStoreState } from "../../../store";
import fastArrayCompare from "@/UI/internals/fastArrayCompare";

type NavState = NavStoreState["navigationBar"]["navState"];

export type UseNavStateParamTKey =
  | keyof NavState
  | Array<keyof NavState>
  | null;

export type UseNavStateReturnValue<TKey extends UseNavStateParamTKey = null> =
  TKey extends keyof NavState
    ? NavState[TKey]
    : TKey extends Array<infer Keys extends keyof NavState>
      ? { [K in Keys]: NavState[K] }
      : NavState;

export default function useNavState<TKey extends UseNavStateParamTKey = null>(
  key?: TKey,
): UseNavStateReturnValue<TKey> {
  const navApiRef = useNavigationBarApi();

  if (Array.isArray(key)) {
    const stateArr = useNavMultiArgsSelector(
      navApiRef,
      navStateSelector,
      key as TKey[],
      fastArrayCompare as (a: any, b: any) => boolean,
    );

    return Object.fromEntries(
      key.map((k, i) => [k, stateArr[i]]),
    ) as UseNavStateReturnValue<TKey>;
  }

  return useNavSelector(
    navApiRef,
    navStateSelector,
    key,
  ) as UseNavStateReturnValue<TKey>;
}
