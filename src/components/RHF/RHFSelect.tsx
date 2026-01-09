import type { Control, FieldValues, Path } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Select } from "@/components/ui/select";

export type Option = {
  label: string;
  value: string | number;
};

type Props<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  options: Option[];
  disabled?: boolean;
  className?: string;

  /** react-select style */
  isMulti?: boolean;
  isClearable?: boolean;

  /** khi clear */
  clearValue?: "" | undefined;
};

export default function RHFSelect<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  options,
  disabled = false,
  className,
  isMulti = false,
  isClearable = true,
  clearValue = "",
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const value = field.value;

        const selected = isMulti
          ? options.filter(
              (opt) => Array.isArray(value) && value.includes(opt.value)
            )
          : options.find((opt) => opt.value === value) ?? null;

        return (
          <FormItem className={className}>
            {label ? <FormLabel>{label}</FormLabel> : null}
            <FormControl>
              <Select
                value={selected}
                isMulti={isMulti}
                options={options}
                placeholder={placeholder}
                isDisabled={disabled}
                isClearable={isClearable}
                hasError={!!fieldState?.error}
                onChange={(option) => {
                  if (isMulti) {
                    const arr = (option as Option[] | null) ?? [];
                    field.onChange(arr.map((o) => o.value));
                  } else {
                    const opt = option as Option | null;
                    field.onChange(opt?.value ?? clearValue);
                  }
                }}
              />
            </FormControl>
            <FormMessage className="-mt-1 text-base" />
          </FormItem>
        );
      }}
    />
  );
}
