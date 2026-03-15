import { useState } from "react";

export type UseControllableStateProps<T> = {
  value?: T;
  defaultValue: T;
  onChange?: (value: T) => void;
};

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateProps<T>) {
  const [localValue, setLocalValue] = useState(defaultValue);

  const isControlled = value !== undefined;
  const state = isControlled ? value : localValue;

  const setState = (newValue: T) => {
    if (!isControlled) {
      setLocalValue(newValue);
    }
    if (onChange) {
      onChange(newValue);
    }
  };

  return [state, setState] as const;
}