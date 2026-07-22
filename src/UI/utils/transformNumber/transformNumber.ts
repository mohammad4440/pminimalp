export type InputValue = string | number | null | undefined;

/**
 * Transforms the input value to a string.
 *
 * @param {InputValue} value - The value to transform.
 * @param {string} [defaultValue=''] - The default value to return if the input value is null, undefined, or NaN.
 * @returns {string} - The transformed string value.
 */
export function transformValue(
  value: InputValue,
  defaultValue: string = ""
): string {
  return value == null || (typeof value == "number" && Number.isNaN(value))
    ? defaultValue
    : value.toString();
}

/**
 * Transforms the output value on change event.
 *
 * @param {string | number} value - The value to transform.
 * @returns {string} - The cleaned and transformed value.
 */
export function transformValueOnChange(value: string | number): string {
  const transformedValue = transformValue(value).replace(/[^0-9.]/g, "");
  const [prev, ...next] = transformedValue.split(".");

  return next.length > 0 ? `${prev}.${next.join("")}` : prev;
}

/**
 * Transforms the output value on blur event.
 *
 * @param {InputValue} value - The value to transform.
 * @param {string | number} [defaultValue=''] - The default value to return if the input value is null, undefined, or NaN.
 * @returns {string | number} - The transformed numeric value or the default value.
 */
export function transformValueOnBlur(
  value: InputValue,
  defaultValue: string | number = ""
): string | number {
  if (value == null || (typeof value == "number" && Number.isNaN(value)))
    return defaultValue;

  const transformedValue = parseFloat(value.toString());
  return Number.isNaN(transformedValue) ? defaultValue : transformedValue;
}

export const transformNumber = {
  onChange: transformValueOnChange,
  onBlur: transformValueOnBlur,
  value: transformValue,
};
