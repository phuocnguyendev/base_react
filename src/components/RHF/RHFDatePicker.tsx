import type { FieldValues } from "react-hook-form";
import type { DateRange } from "react-day-picker";

import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";

// giả sử bạn đã có RHFBaseProps
// type RHFBaseProps<T extends FieldValues> = { control: Control<T>; name: Path<T>; ... }

type BaseProps<TFieldValues extends FieldValues> =
  RHFBaseProps<TFieldValues> & {
    placeholder?: string;
    /** clear về null/undefined tùy convention */
    clearValue?: undefined | null;
  };

type SingleProps<TFieldValues extends FieldValues> = BaseProps<TFieldValues> & {
  mode?: "single"; // default
};

type MultipleProps<TFieldValues extends FieldValues> =
  BaseProps<TFieldValues> & {
    mode: "multiple";
  };

type RangeProps<TFieldValues extends FieldValues> = BaseProps<TFieldValues> & {
  mode: "range";
};

type Props<TFieldValues extends FieldValues> =
  | SingleProps<TFieldValues>
  | MultipleProps<TFieldValues>
  | RangeProps<TFieldValues>;

function toDate(v: unknown): Date | undefined {
  if (!v) return undefined;
  if (v instanceof Date) return v;
  const d = new Date(v as string | number);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function formatLabel(
  mode: "single" | "multiple" | "range",
  value: unknown,
  placeholder: string
) {
  if (mode === "single") {
    const d = toDate(value);
    return d ? d.toLocaleDateString() : placeholder;
  }

  if (mode === "multiple") {
    const arr = Array.isArray(value)
      ? (value.map(toDate).filter(Boolean) as Date[])
      : [];
    return arr.length ? `Đã chọn ${arr.length} ngày` : placeholder;
  }

  // range
  const r = value as DateRange | undefined;
  const from = r?.from ? r.from.toLocaleDateString() : "";
  const to = r?.to ? r.to.toLocaleDateString() : "";
  return r?.from ? `${from}${r?.to ? ` – ${to}` : ""}` : placeholder;
}

export default function RHFDatePicker<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  disabled = false,
  className,
  placeholder = "Chọn ngày",
  clearValue = undefined,
  mode = "single",
}: Props<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const buttonText = formatLabel(mode, field.value, placeholder);

        return (
          <FormItem className={className}>
            {label ? <FormLabel>{label}</FormLabel> : null}
            <FormControl>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={disabled}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      buttonText === placeholder && "text-muted-foreground",
                      fieldState?.error && "border-destructive"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {buttonText}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                  {mode === "single" && (
                    <Calendar
                      mode="single"
                      selected={toDate(field.value)}
                      onSelect={(d) => field.onChange(d ?? clearValue)}
                    />
                  )}

                  {mode === "multiple" && (
                    <Calendar
                      mode="multiple"
                      selected={
                        Array.isArray(field.value)
                          ? (field.value.map(toDate).filter(Boolean) as Date[])
                          : []
                      }
                      onSelect={(days) => field.onChange(days ?? clearValue)}
                    />
                  )}

                  {mode === "range" && (
                    <Calendar
                      mode="range"
                      selected={field.value as DateRange | undefined}
                      onSelect={(range) => field.onChange(range ?? clearValue)}
                    />
                  )}
                </PopoverContent>
              </Popover>
            </FormControl>
            <FormMessage className="-mt-1 text-base" />
          </FormItem>
        );
      }}
    />
  );
}
