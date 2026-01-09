import type { Control, FieldValues, Path } from "react-hook-form";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";

type Props<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  disabled?: boolean;
  className?: string;
};

export default function RHFSwitch<TFieldValues extends FieldValues>({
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
            {label ? <FormLabel className="mb-0">{label}</FormLabel> : null}
            <FormControl>
              <Switch
                checked={!!field.value}
                onCheckedChange={field.onChange}
                disabled={disabled}
              />
            </FormControl>
          </div>
          <FormMessage className="-mt-1 text-base" />
        </FormItem>
      )}
    />
  );
}
