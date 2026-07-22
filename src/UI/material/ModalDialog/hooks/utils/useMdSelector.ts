"use client";

import {
  useSelector,
  useMultiArgsSelector,
  ExtractSelectorArgs,
  AnySelector,
} from "@/UI/internals/StoreManager";
import { UseModalDialogApiReturnValue } from "../useModalDialogApi";
import { shallowCompare } from "@/UI/internals/shallow";
import { ModalDialogStoreState } from "../../store";

export type MdSelectorApi<State = ModalDialogStoreState> = React.RefObject<{
  state: State;
}>;
export interface MdOutputSelector<State, Args, Result> {
  (mdApiRef: MdSelectorApi<State>, args?: Args): Result;
}

export const useMdSelector = <Selector extends AnySelector>(
  mdApiRef: UseModalDialogApiReturnValue,
  selector: Selector,
  args?: ExtractSelectorArgs<Selector>,
  equals: <U = ReturnType<Selector>>(a: U, b: U) => boolean = shallowCompare,
): ReturnType<Selector> =>
  useSelector(mdApiRef.current.store, selector, args, equals);

export const useMdMultiArgsSelector = <Selector extends AnySelector>(
  mdApiRef: UseModalDialogApiReturnValue,
  selector: Selector,
  args: ExtractSelectorArgs<Selector>[],
  equals: <U = ReturnType<Selector>>(a: U, b: U) => boolean = shallowCompare,
): ReturnType<Selector>[] =>
  useMultiArgsSelector(mdApiRef.current.store, selector, args, equals);
