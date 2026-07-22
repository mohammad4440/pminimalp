"use client";

import {
  useSelector,
  useMultiArgsSelector,
  ExtractSelectorArgs,
  AnySelector,
} from "@/UI/internals/StoreManager";
import { NavStoreState } from "../../store";
import { UseNavigationBarApiReturnValue } from "../useNavigationBarApi";

export type NavSelectorApiRef<State = NavStoreState> = React.RefObject<{
  state: State;
}>;
export interface NavOutputSelector<State, Args, Result> {
  (navApiRef: NavSelectorApiRef<State>, args?: Args): Result;
}

export const useNavSelector = <Selector extends AnySelector>(
  navApiRef: UseNavigationBarApiReturnValue,
  selector: Selector,
  args?: ExtractSelectorArgs<Selector>,
  equals?: <U = ReturnType<Selector>>(a: U, b: U) => boolean,
): ReturnType<Selector> =>
  useSelector(navApiRef.current.store, selector, args, equals);

export const useNavMultiArgsSelector = <Selector extends AnySelector>(
  navApiRef: UseNavigationBarApiReturnValue,
  selector: Selector,
  args: ExtractSelectorArgs<Selector>[],
  equals?: <U = ReturnType<Selector>>(a: U, b: U) => boolean,
): ReturnType<Selector>[] =>
  useMultiArgsSelector(navApiRef.current.store, selector, args, equals);
