"use client";

import useNavItems, {
  UseNavItemsParameters,
} from "../hooks/plugins/useNavItems";
import useNavItemExpansion, {
  UseNavItemExpansionParameters,
} from "../hooks/plugins/useNavItemExpansion";
import useNavItemSelection, {
  UseNavItemSelectionParameters,
} from "../hooks/plugins/useNavItemSelection";
import useNavItemActive, {
  UseNavItemActiveParameters,
} from "../hooks/plugins/useNavItemActive";
import useNavItemDisabled, {
  UseNavItemDisabledParameters,
} from "../hooks/plugins/useNavItemDisabled";
import useNavItemLoading, {
  UseNavItemLoadingParameters,
} from "../hooks/plugins/useNavItemLoading";
import { ConvertPluginsIntoSignatures } from "../hooks/plugins/plugin";

export const NAVIGATION_Bar_PLUGINS = [
  useNavItemSelection,
  useNavItemExpansion,
  useNavItemActive,
  useNavItemDisabled,
  useNavItemLoading,
  useNavItems,
] as const;

export type NavPluginSignatures = ConvertPluginsIntoSignatures<
  typeof NAVIGATION_Bar_PLUGINS
>;

export interface NavPluginsParams
  extends UseNavItemsParameters,
    UseNavItemExpansionParameters,
    UseNavItemSelectionParameters,
    UseNavItemActiveParameters,
    UseNavItemDisabledParameters,
    UseNavItemLoadingParameters {}
