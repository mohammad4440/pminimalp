import * as React from "react";
import { StyledComponentProps } from "@/UI/styles/styled";
import { DistributiveOmit } from "../utils/types";

/**
 * A component whose root component can be controlled via a `component` prop.
 *
 * Adjusts valid props based on the type of `component`.
 */
export interface OverridableComponent<TypeMap extends OverridableTypeMap> {
  <RootComponent extends React.ElementType>(
    props: OverrideProps<TypeMap, RootComponent> & {
      /**
       * The component used for the root node.
       * Either a string to use a HTML element or a component.
       */
      component: RootComponent;
    }
  ): React.JSX.Element | null;
  <RootComponent extends React.ElementType>(
    props: DefaultComponentProps<TypeMap> & {
      /**
       * The component used for the root node.
       * Either a string to use a HTML element or a component.
       */
      component?: RootComponent;
    }
  ): React.JSX.Element | null;
  propTypes?: any;
}

/**
 * Props of the component if `component={Component}` is used.
 */
export type OverrideProps<
  TypeMap extends OverridableTypeMap,
  RootComponent extends React.ElementType,
> = BaseProps<TypeMap> &
  DistributiveOmit<
    React.ComponentPropsWithRef<RootComponent>,
    keyof BaseProps<TypeMap>
  > & {
    /**
     * The component used for the root node.
     * Either a string to use a HTML element or a component.
     */
    component?: RootComponent;
  };

/**
 * Props if `component={Component}` is NOT used.
 */
export type DefaultComponentProps<TypeMap extends OverridableTypeMap> =
  BaseProps<TypeMap> &
    DistributiveOmit<
      React.ComponentPropsWithRef<TypeMap["defaultComponent"]>,
      keyof BaseProps<TypeMap>
    >;

/**
 * Props defined on the component (+ common material-ui props).
 */
export type BaseProps<TypeMap extends OverridableTypeMap> = TypeMap["props"] &
  CommonProps;

/**
 * Props that are valid for material-ui components.
 */
export interface CommonProps extends StyledComponentProps<never> {
  className?: string;
  style?: React.CSSProperties;
}
export interface OverridableTypeMap {
  props: {};
  defaultComponent: React.ElementType;
}
