import {
  ComponentsPropsList as MuiComponentsPropsList,
  ComponentNameToClassKey as MuiComponentNameToClassKey,
  ComponentsProps as MuiComponentsProps,
  Components as MuiComponents,
} from "@mui/material/styles";
import { CSSInterpolation, CSSObject, Interpolation } from "./styled";

export interface ComponentsPropsList extends MuiComponentsPropsList {}
export interface ComponentsProps extends MuiComponentsProps {}
export interface ComponentNameToClassKey extends MuiComponentNameToClassKey {}
export interface Components<Theme = unknown> extends MuiComponents<Theme> {}

export type OverridesStyleRules<
  ClassKey extends string = string,
  ComponentName = keyof ComponentsPropsList,
  Theme = unknown,
  OverrideOwnerState = null,
> = Record<
  ClassKey,
  Interpolation<
    (ComponentName extends keyof ComponentsPropsList
      ? ComponentsPropsList[ComponentName] &
          Record<string, unknown> & {
            ownerState: OverrideOwnerState extends null
              ? ComponentsPropsList[ComponentName] & Record<string, unknown>
              : OverrideOwnerState;
          }
      : {}) & {
      theme: Theme;
    } & Record<string, unknown>
  >
>;

export type ComponentsOverrides<
  Theme = unknown,
  OverrideOwnerState = unknown,
> = {
  [Name in keyof ComponentNameToClassKey]?: Partial<
    OverridesStyleRules<
      ComponentNameToClassKey[Name],
      Name,
      Theme,
      OverrideOwnerState
    >
  >;
} & {
  MuiCssBaseline?: CSSObject | string | ((theme: Theme) => CSSInterpolation);
};

export type ComponentsVariants<
  Theme = unknown,
  OverrideOwnerState = unknown,
> = {
  [Name in keyof ComponentsPropsList]?: Array<{
    props:
      | Partial<ComponentsPropsList[Name]>
      | ((
          props: Partial<ComponentsPropsList[Name]> & {
            ownerState: OverrideOwnerState extends unknown
              ? Partial<ComponentsPropsList[Name]>
              : OverrideOwnerState;
          },
        ) => boolean);
    style: Interpolation<{
      theme: Theme;
    }>;
  }>;
};
