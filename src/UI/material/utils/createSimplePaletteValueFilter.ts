import {
  CreateComponentVariantStylesReturnFunction,
  CreateComponentVariantStylesReturnFunctionParams,
} from "@/UI/styles/createComponentVariantStyles";
import {
  ComponentColorKey,
  ComponentVariantKey,
  componentVariants,
  CSSProperties,
  PaletteColorOptions,
  SimplePaletteColorOptions,
  Theme,
} from "@/UI/styles/theme";
import resolveMaybeFn from "@/UI/utils/resolveMaybeFn";

/**
 * Type guard to check if the object has a "main" property of type string.
 *
 * @param obj - the object to check
 * @returns boolean
 */
function hasCorrectMainProperty(obj: AdditionalPropertiesToCheck) {
  return typeof (obj as unknown as { main: string }).main === "string";
}
/**
 * Checks if the object conforms to the SimplePaletteColorOptions type.
 * The minimum requirement is that the object has a "main" property of type string, this is always checked.
 * Optionally, you can pass additional properties to check.
 *
 * @param obj - The object to check
 * @param additionalPropertiesToCheck - Array containing "light", "dark", and/or "contrastText"
 * @returns boolean
 */
export function checkSimplePaletteColorValues(
  obj: AdditionalPropertiesToCheck,
  additionalPropertiesToCheck = [],
) {
  if (!hasCorrectMainProperty(obj)) {
    return false;
  }
  for (const value of additionalPropertiesToCheck) {
    if (!obj.hasOwnProperty(value) || typeof obj[value] !== "string") {
      return false;
    }
  }
  return true;
}

type AdditionalPropertiesToCheck = (keyof Omit<
  SimplePaletteColorOptions,
  "main"
>)[];
/**
 * Creates a filter function used to filter simple palette color options.
 * The minimum requirement is that the object has a "main" property of type string, this is always checked.
 * Optionally, you can pass additional properties to check.
 *
 * @param additionalPropertiesToCheck - Array containing "light", "dark", and/or "contrastText"
 * @returns ([, value]: [any, PaletteColorOptions]) => boolean
 */
export default function createSimplePaletteValueFilter(
  additionalPropertiesToCheck?: AdditionalPropertiesToCheck,
): ([, value]: [any, PaletteColorOptions]) => boolean {
  return ([, value]) =>
    value &&
    checkSimplePaletteColorValues(
      value as AdditionalPropertiesToCheck,
      additionalPropertiesToCheck as [],
    );
}

export type CreateVariantAndColorPaletteFilterWithStylesResult<
  ExternalParams extends object,
  Variant extends ComponentVariantKey = ComponentVariantKey,
> = {
  /**
   * Params forward to the `createComponentVariantStylesCreator` function.
   */
  variantStyleFnParams?:
    | (<TProps extends Record<string, any>>(
        props: TProps,
      ) => CreateComponentVariantStylesReturnFunctionParams<
        Variant,
        ExternalParams
      >)
    | CreateComponentVariantStylesReturnFunctionParams<Variant, ExternalParams>;
  /**
   * The variant prop name.
   * @default "variant"
   */
  variantPropName?: string;
  /**
   * The color prop name.
   * @default "color"
   */
  colorPropName?: string;
  /**
   * Defines extra styles if needed.
   */
  styles?:
    | (<TProps extends Record<string, any>>(
        color: ComponentColorKey & string,
        props: TProps,
      ) => CSSProperties)
    | CSSProperties;
};
/**
 * Create a component variants styles and with colors that filters `createSimplePaletteValueFilter` and returns the CSSInterpolation variants array.
 *
 * @param theme - Mui Theme object.
 * @param createComponentVariantStyles - A function that styles the variants from theme colors.
 * @param options - Optional overridable options for `createComponentVariantStyles`
 * @returns CSSInterpolation variants array
 */
export function createVariantAndColorPaletteFilterWithStyles<
  ExternalParams extends object,
  Variant extends ComponentVariantKey = ComponentVariantKey,
>(
  theme: Theme,
  createComponentVariantStylesCreator: CreateComponentVariantStylesReturnFunction<ExternalParams>,
  options?:
    | CreateVariantAndColorPaletteFilterWithStylesResult<
        ExternalParams,
        Variant
      >
    | ((
        variant: Variant,
      ) => CreateVariantAndColorPaletteFilterWithStylesResult<
        ExternalParams,
        Variant
      >),
) {
  return componentVariants.flatMap((variant) => {
    const themePaletteColors = [
      ...Object.entries(theme.palette).filter(
        createSimplePaletteValueFilter() as () => boolean,
      ),
      ["default"],
      ["standard"],
    ];
    const resolvedOpts = resolveMaybeFn(options, variant as Variant);

    const colorPropName = resolvedOpts?.colorPropName ?? "color";
    const variantPropName = resolvedOpts?.variantPropName ?? "variant";

    return themePaletteColors.map(([color]) => ({
      props: {
        [colorPropName]: color,
        [variantPropName]: variant,
      },
      style:
        typeof resolvedOpts?.styles === "function" ||
        typeof resolvedOpts?.variantStyleFnParams === "function"
          ? (props: any) => ({
              ...createComponentVariantStylesCreator(color, {
                variant,
                ...(resolvedOpts.variantStyleFnParams as any)?.(props),
              } as CreateComponentVariantStylesReturnFunctionParams<
                Variant,
                ExternalParams
              >)(theme),
              // external styles
              ...(resolvedOpts.styles as any)?.(color, props),
            })
          : {
              ...createComponentVariantStylesCreator(color, {
                variant,
                ...resolvedOpts?.variantStyleFnParams,
              } as CreateComponentVariantStylesReturnFunctionParams<
                Variant,
                ExternalParams
              >)(theme),
              // external styles
              ...resolvedOpts?.styles,
            },
    }));
  });
}
