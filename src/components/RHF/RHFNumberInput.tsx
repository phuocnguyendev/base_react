import type { FieldValues } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

type Props<TFieldValues extends FieldValues> = RHFBaseProps<TFieldValues> & {
  placeholder?: string;
  allowDecimal?: boolean;
};

function sanitizeNumber(input: string, allowDecimal: boolean) {
  // giữ lại digits, (.) nếu allowDecimal
  const cleaned = allowDecimal
    ? input.replace(/[^\d.]/g, "")
    : input.replace(/[^\d]/g, "");
  if (!allowDecimal) return cleaned;
  // chỉ cho 1 dấu chấm
  const parts = cleaned.split(".");
  return parts.length <= 2 ? cleaned : `${parts[0]}.${parts.slice(1).join("")}`;
}

export default function RHFNumberInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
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
              value={field.value ?? ""}
              onChange={(e) =>
                field.onChange(sanitizeNumber(e.target.value, allowDecimal))
              }
              placeholder={placeholder}
              disabled={disabled}
              inputMode="numeric"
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
