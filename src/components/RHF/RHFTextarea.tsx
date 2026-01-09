import type { FieldValues } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

type Props<TFieldValues extends FieldValues> = RHFBaseProps<TFieldValues> & {
  placeholder?: string;
  rows?: number;
};

export default function RHFTextarea<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  rows = 4,
  disabled = false,
  className,
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormItem className={className}>
          {label ? <FormLabel>{label}</FormLabel> : null}
          <FormControl>
            <Textarea
              {...field}
              placeholder={placeholder}
              rows={rows}
              disabled={disabled}
              className={`${
                fieldState?.error ? "border border-destructive" : ""
              } ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}`}
            />
          </FormControl>
          <FormMessage className="-mt-1 text-base" />
        </FormItem>
      )}
    />
  );
}
