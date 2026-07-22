"use client";

import {
  useNavSelector,
  useNavMultiArgsSelector,
} from "../../utils/useNavSelector";
import { navRootPropsSelector } from "./useNavRootProps.selectors";
import { useNavigationBarApi } from "../../useNavigationBarApi";
import { NavStoreState } from "../../../store";
import fastArrayCompare from "@/UI/internals/fastArrayCompare";

type RequiredNavProps = Required<NavStoreState["navigationBar"]["rootProps"]>;

export type UseNavRootPropsParamTKey =
  | keyof RequiredNavProps
  | Array<keyof RequiredNavProps>
  | null;

export type UseNavRootPropsReturnValue<
  TKey extends UseNavRootPropsParamTKey = null,
> = TKey extends keyof RequiredNavProps
  ? RequiredNavProps[TKey]
  : TKey extends Array<infer Keys extends keyof RequiredNavProps>
    ? { [K in Keys]: RequiredNavProps[K] }
    : RequiredNavProps;

export default function useNavRootProps<
  TKey extends UseNavRootPropsParamTKey = null,
>(key?: TKey): UseNavRootPropsReturnValue<TKey> {
  const navApiRef = useNavigationBarApi();

  if (Array.isArray(key)) {
    const propsArr = useNavMultiArgsSelector(
      navApiRef,
      navRootPropsSelector,
      key as TKey[],
      fastArrayCompare as (a: any, b: any) => boolean,
    );
    return Object.fromEntries(
      key.map((k, i) => [k, propsArr[i]]),
    ) as UseNavRootPropsReturnValue<TKey>;
  }

  return useNavSelector(
    navApiRef,
    navRootPropsSelector,
    key,
  ) as UseNavRootPropsReturnValue<TKey>;
}
