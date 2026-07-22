import * as React from "react";

/**
 * Custom hook to manage the state of tabs.
 *
 * @param {string} defaultValue - The initial value of the tab.
 *
 * @returns {UseTabsReturn} - An object containing:
 * - `value`: The current value of the tab.
 * - `setValue`: A function to manually set the value of the tab.
 * - `onChange`: A function to handle the change event when a new tab is selected.
 *
 * @example
 * const { value, onChange } = useTabs('tab1');
 *
 * return (
 *   <Tabs value={value} onChange={onChange}>
 *     <Tab label="Tab 1" value="tab1" />
 *     <Tab label="Tab 2" value="tab2" />
 *   </Tabs>
 * );
 */
export default function useTabs(defaultValue: string): UseTabsReturnValue {
  const [value, setValue] = React.useState(defaultValue);

  const onChange: UseTabsReturnValue["onChange"] = React.useCallback(
    (_, newValue) => {
      setValue(newValue);
    },
    []
  );

  return { value, setValue, onChange };
}

export interface UseTabsReturnValue {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  onChange: (event: React.SyntheticEvent, newValue: string) => void;
}
