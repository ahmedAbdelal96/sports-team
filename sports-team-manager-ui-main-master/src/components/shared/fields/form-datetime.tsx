"use client";
import { useTranslation } from "@/app/i18n/client";
import { TimePicker } from "@/components/ui/time-picker";
import { cn } from "@/utils/class-names";
import { format } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { Path, useFormContext } from "react-hook-form";
import { Button } from "../../ui/button";
import { Calendar } from "../../ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";

export const FormDateTime = <T extends Record<string, any>>({
  fieldName,
  label,
  lang,
  required = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  lang: string;
  required?: boolean;
}) => {
  const {
    control,
    formState: { errors },
    getValues,
    setValue,
  } = useFormContext();
  const { t } = useTranslation(lang, "form");
  const fieldError = errors[fieldName]?.message as string | undefined;
  const [isOpen, setIsOpen] = useState(false);

  function handleTimeChange(
    type: "hour" | "minute" | "ampm",
    value: string,
    field: any
  ) {
    const currentDate = field.value || new Date();
    let newDate = new Date(currentDate);

    if (type === "hour") {
      let hour = parseInt(value, 10);
      const isPM = newDate.getHours() >= 12;
      if (isPM) hour += 12; // Convert to 24-hour format
      newDate.setHours(hour);
    } else if (type === "minute") {
      newDate.setMinutes(parseInt(value, 10));
    } else if (type === "ampm") {
      const hours = newDate.getHours();
      if (value === "AM" && hours >= 12) {
        newDate.setHours(hours - 12);
      } else if (value === "PM" && hours < 12) {
        newDate.setHours(hours + 12);
      }
    }

    field.onChange(newDate);
  }

  return (
    <FormField
      key={fieldName}
      control={control}
      name={fieldName}
      {...props}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <Popover open={isOpen} onOpenChange={setIsOpen} modal={true}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full font-normal",
                    !field.value && "text-muted-foreground"
                  )}
                >
                  {field.value ? (
                    format(field.value, "PPP HH:mm a")
                  ) : (
                    <span>{t("form-select-date-time")}</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent
              className="w-full p-0 overflow-auto max-h-[300px]"
              align="start"
            >
              <Calendar
                className="w-full"
                mode="single"
                fromYear={1900}
                toYear={new Date().getFullYear() + 30}
                captionLayout="dropdown"
                selected={field.value}
                onSelect={field.onChange}
                locale={lang === "ar" ? ar : enUS}
                disabled={(date) => date < new Date("1900-01-01")}
                initialFocus
              />
              <div className="p-3 border-t border-border">
                <TimePicker
                  setDate={field.onChange}
                  date={field.value}
                  lang={lang}
                />
              </div>
            </PopoverContent>
          </Popover>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
