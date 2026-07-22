"use client";

import {
  useNavSelector,
  useNavMultiArgsSelector,
} from "../../utils/useNavSelector";
import { navTreeViewPropsSelector } from "./useNavTreeViewProps.selectors";
import { useNavigationBarApi } from "../../useNavigationBarApi";
import { NavigationTreeViewProps } from "../../../components/NavigationTreeView";
import fastArrayCompare from "@/UI/internals/fastArrayCompare";

export type UseNavTreeViewPropsParamTKey =
  | keyof NavigationTreeViewProps
  | Array<keyof NavigationTreeViewProps>
  | null;

type RequiredTreeViewProps = Required<NavigationTreeViewProps>;

export type UseNavTreeViewPropsReturnValue<
  TKey extends UseNavTreeViewPropsParamTKey = null,
> = TKey extends keyof RequiredTreeViewProps
  ? RequiredTreeViewProps[TKey]
  : TKey extends Array<infer Keys extends keyof RequiredTreeViewProps>
    ? { [K in Keys]: RequiredTreeViewProps[K] }
    : RequiredTreeViewProps;

export default function useNavTreeViewProps<
  TKey extends UseNavTreeViewPropsParamTKey = null,
>(key?: TKey): UseNavTreeViewPropsReturnValue<TKey> {
  const navApiRef = useNavigationBarApi();

  if (Array.isArray(key)) {
    const propsArr = useNavMultiArgsSelector(
      navApiRef,
      navTreeViewPropsSelector,
      key as TKey[],
      fastArrayCompare as (a: any, b: any) => boolean,
    );
    return Object.fromEntries(
      key.map((k, i) => [k, propsArr[i]]),
    ) as UseNavTreeViewPropsReturnValue<TKey>;
  }

  return useNavSelector(
    navApiRef,
    navTreeViewPropsSelector,
    key,
  ) as UseNavTreeViewPropsReturnValue<TKey>;
}
