"use client";

import { useTranslation } from "@/app/i18n/client";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/utils/class-names";
import { CalendarIcon } from "@radix-ui/react-icons";
import { format, Locale } from "date-fns";
import { enUS } from "date-fns/locale";
import * as React from "react";
import type { DateRange } from "react-day-picker";
import { Button } from "./button";

interface DateRangePickerProps
  extends React.ComponentPropsWithoutRef<typeof PopoverContent> {
  onUpdate: (values: { range: DateRange }) => void;
  initialDateFrom: Date | string;
  initialDateTo: Date | string;
  align?: "start" | "center" | "end";
  showCompare?: boolean;
  locale?: Locale;
  lang: string;
  placeholder?: string;
  triggerVariant?: any;
  triggerSize?: any;
  triggerClassName?: string;
}

export function DateRangePicker({
  onUpdate,
  initialDateFrom,
  initialDateTo,
  align = "center",
  showCompare = false,
  locale = enUS,
  lang,
  placeholder = "Pick a date",
  triggerVariant = "outline",
  triggerSize = "default",
  triggerClassName,
  className,
  ...props
}: DateRangePickerProps) {
  const { t } = useTranslation(lang, "common");

  const parseDate = (date: Date | string): Date =>
    typeof date === "string" ? new Date(date) : date;

  const [range, setRange] = React.useState<DateRange>({
    from: parseDate(initialDateFrom),
    to: parseDate(initialDateTo),
  });

  const handleDateChange = (newRange: DateRange) => {
    // Ensure both `from` and `to` are defined before updating
    if (newRange?.from) {
      setRange(newRange);
      onUpdate({ range: newRange });
    } else {
      // Reset to the initial state if the selection is cleared
      setRange({
        from: parseDate(initialDateFrom),
        to: parseDate(initialDateTo),
      });
    }
  };

  return (
    <div className="grid gap-2">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={triggerVariant}
            size={triggerSize}
            className={cn(
              "w-full justify-start truncate text-left font-normal",
              !range.from && !range.to && "text-muted-foreground",
              triggerClassName
            )}
          >
            <CalendarIcon className="mr-2 size-4" />
            {range.from ? (
              range.to ? (
                <>
                  {format(range.from, "LLL dd, y", { locale })} -{" "}
                  {format(range.to, "LLL dd, y", { locale })}
                </>
              ) : (
                format(range.from, "LLL dd, y", { locale })
              )
            ) : (
              <span>{t(placeholder)}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align={align}
          className={cn("w-auto p-0", className)}
          {...props}
        >
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={range.from}
            selected={range}
            onSelect={handleDateChange}
            numberOfMonths={2}
            className="bg-white dark:bg-black"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
