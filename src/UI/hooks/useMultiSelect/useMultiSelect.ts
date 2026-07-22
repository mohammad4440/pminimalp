import * as React from "react";

/**
 * Custom hook to manage the selection state of a list of items.
 *
 * @param {string[]} itemIds - The list of item IDs to manage.
 * @param {string[]} [defaultSelected=[]] - The list of default selected item IDs.
 *
 * @returns {UseMultiSelectReturn} - An object containing:
 * - `values`: The current list of selected item IDs.
 * - `status`: The current selection status ('checked', 'unchecked', 'indeterminate').
 * - `setValues`: A function to manually set the selected item IDs.
 * - `onSelectAllItems`: A function to select all items.
 * - `onDeSelectAllItems`: A function to deselect all items.
 * - `onToggleSelectItem`: A function to toggle the selection of a specific item.
 *
 * @example
 * const { values, status, onSelectAllItems, onDeSelectAllItems, onToggleSelectItem } = useMultiSelect(['item1', 'item2', 'item3'], ['item1']);
 *
 * return (
 *   <div>
 *     <button onClick={onSelectAllItems}>Select All</button>
 *     <button onClick={onDeSelectAllItems}>Deselect All</button>
 *     {itemIds.map(itemId => (
 *       <div key={itemId}>
 *         <input
 *           type="checkbox"
 *           checked={values.includes(itemId)}
 *           onChange={() => onToggleSelectItem(itemId)}
 *         />
 *         {itemId}
 *       </div>
 *     ))}
 *   </div>
 * );
 */
export default function useMultiSelect(
  itemIds: string[],
  defaultSelected?: string[]
): UseMultiSelectReturnValue {
  const [values, setValues] = React.useState(defaultSelected ?? []);

  const onToggleSelectItem: UseMultiSelectReturnValue["onToggleSelectItem"] =
    React.useCallback((inputValue) => {
      setValues((prev) => updateSelectedItems(prev, inputValue));
    }, []);

  const onSelectAllItems: UseMultiSelectReturnValue["onSelectAllItems"] =
    React.useCallback(() => {
      setValues((r) => (r.length === itemIds.length ? [] : itemIds));
    }, [itemIds]);

  const onDeSelectAllItems: UseMultiSelectReturnValue["onDeSelectAllItems"] =
    React.useCallback(() => {
      setValues([]);
    }, []);

  const status = React.useMemo(
    () =>
      values.length === 0
        ? "unchecked"
        : values.length === itemIds.length
          ? "checked"
          : "indeterminate",
    [itemIds.length, values.length]
  );

  return {
    values,
    status,
    setValues,
    onSelectAllItems,
    onDeSelectAllItems,
    onToggleSelectItem,
  };
}

export function updateSelectedItems(
  selectedItems: string[],
  newItem: string
): string[] {
  return selectedItems.includes(newItem)
    ? selectedItems.filter((elm) => elm !== newItem)
    : [...selectedItems, newItem];
}

export interface UseMultiSelectReturnValue {
  values: string[];
  status: "checked" | "unchecked" | "indeterminate";
  setValues: React.Dispatch<React.SetStateAction<string[]>>;
  onSelectAllItems: () => void;
  onDeSelectAllItems: () => void;
  onToggleSelectItem: (inputValue: string) => void;
}
