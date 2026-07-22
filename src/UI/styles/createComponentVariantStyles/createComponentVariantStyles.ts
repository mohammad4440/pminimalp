"use client";
"use strick";

import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";
import componentVariantStyles, {
  ComponentVariantStyleOptions,
  ComponentVariantStyleVariants,
} from "../componentVariantStyles";
import { ComponentColorKey, ComponentVariantKey } from "../theme";

const initialOpts = {
  filled: { disableMouseHover: true },
  outlined: { disableMouseHover: true },
  text: { disableMouseHover: true },
  soft: { disableMouseHover: true },
  waterSoft: { disableMouseHover: true },
  inverted: { disableMouseHover: true },
};

export type CreateComponentVariantStyleVariantOptions<
  ExternalParams extends object = {},
> =
  | (<Color extends string, Variant extends ComponentVariantKey>(
      color: Color | ComponentColorKey,
      params: CreateComponentVariantStylesReturnFunctionParams<
        Variant,
        ExternalParams
      >,
    ) => Partial<Record<ComponentVariantKey, ComponentVariantStyleOptions>>)
  | Partial<Record<ComponentVariantKey, ComponentVariantStyleOptions>>;

/**
 * The return value function params of `createComponentVariantStyles`
 */
export type CreateComponentVariantStylesReturnFunctionParams<
  Variant extends ComponentVariantKey,
  ExternalParams extends object = {},
> = {
  /**
   * The variant of the component.
   * @default "filled"
   */
  variant?: Variant;
  /**
   * A partial map of variant style definitions, keyed by variant type.
   * Returns the corresponding style object.
   * @default {}
   */
  variantStyleOptions?: ComponentVariantStyleOptions;
} & ExternalParams;

/**
 * The return value of `createComponentVariantStyles`
 */
export type CreateComponentVariantStylesReturnFunction<
  ExternalParams extends object = {},
> = <Color extends string, Variant extends ComponentVariantKey>(
  color: Color | ComponentColorKey,
  params: CreateComponentVariantStylesReturnFunctionParams<
    Variant,
    ExternalParams
  >,
) => ComponentVariantStyleVariants[Variant];

/**
 * Utility function for generating style configurations for component variants.
 *
 * This function provides a consistent way to define and access style objects for
 * components across different variants (e.g., `filled`, `outlined`, `text`, etc.)
 * and colors (e.g., `primary`, `secondary`, `error`, etc.).
 *
 * The function accepts an optional `variantsOptions` map, allowing you to supply
 * custom variant style definitions. At runtime, it returns a resolver function
 * that, when called with a specific color and optional override options, produces
 * the final variant style object to be applied.
 *
 * ### Example
 * ```ts
 * const variantStyles = createComponentVariantStyles({
 *   filled: {
 *     backgroundColorOnHover: "dark",
 *     useBoxShadowOnHover: true,
 *   },
 * });
 *
 * const primaryFilledStyles = variantStyles("primary", { variant: "filled" });
 * ```
 *
 * ### Key Features
 * - Strongly typed for `ComponentVariantKey` and `ComponentColorKey`
 * - Supports default variant styles with the ability to override at call time
 * - Centralizes variant style logic to keep components consistent and maintainable
 *
 * @param variantsOptions - A partial map of variant style definitions, keyed by variant type.
 * Returns the corresponding style object.
 *
 * @returns A function that resolves a style object for a given color and optional variant options.
 */
const createComponentVariantStyles = <ExternalParams extends object = {}>(
  variantsOptions?:
    | "initial"
    | CreateComponentVariantStyleVariantOptions<ExternalParams>,
) => {
  const variantStyleFun = ((color, params) => {
    const resolvedVariantOpts = resolveMaybeFn(
      variantsOptions === "initial" ? initialOpts : variantsOptions,
      color,
      params,
    );

    const variant = params?.variant ?? "filled";
    return componentVariantStyles(
      color,
      variant,
      params?.variantStyleOptions ?? resolvedVariantOpts?.[variant],
    );
  }) as CreateComponentVariantStylesReturnFunction<ExternalParams>;

  return variantStyleFun;
};

export default createComponentVariantStyles;
