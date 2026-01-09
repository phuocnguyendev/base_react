import React from "react";
import type { Control, FieldValues, Path } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type Props<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  inputType?: React.HTMLInputTypeAttribute;
  disabled?: boolean;
  className?: string;
  allowDecimal?: boolean;
};

export default function RHFInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  inputType = "text",
  disabled = false,
  className,
  allowDecimal = false,
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel>{label}</FormLabel> : null}
          <FormControl>
            <Input
              type={inputType}
              placeholder={placeholder}
              {...field}
              disabled={disabled}
              className={`${
                fieldState?.error ? "border border-destructive" : ""
              } ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
              allowDecimal={allowDecimal}
            />
          </FormControl>
          <FormMessage className="-mt-1 text-base" />
        </FormItem>
      )}
    />
  );
}
