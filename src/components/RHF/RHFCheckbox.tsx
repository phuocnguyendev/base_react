import type { FieldValues } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";

type Props<TFieldValues extends FieldValues> = RHFBaseProps<TFieldValues>;

export default function RHFCheckbox<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  disabled = false,
  className,
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <div className="flex items-center gap-2">
            <FormControl>
              <Checkbox
                checked={!!field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
              />
            </FormControl>
            {label ? <FormLabel className="mb-0">{label}</FormLabel> : null}
          </div>
          <FormMessage className="-mt-1 text-base" />
        </FormItem>
      )}
    />
  );
}
