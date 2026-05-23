"use client";
import { useTranslation } from "@/app/i18n/client";
import { format } from "date-fns";
import { ar, enUS } from "date-fns/locale";
import { CalendarIcon } from "lucide-react";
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

export const FormDate = <T extends Record<string, any>>({
  fieldName,
  label,
  lang,
  fromYear = new Date(),
  toYear = new Date(),
  required = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  lang: string;
  required?: boolean;
  fromYear?: Date;
  toYear?: Date;
}) => {
  const form = useFormContext();
  const { t } = useTranslation(lang, "form");

  return (
    <FormField
      key={fieldName}
      control={form.control}
      name={fieldName}
      {...props}
      render={({ field: fieldProps }) => (
        <FormItem className="flex flex-col">
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <Popover>
            <FormControl>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`pl-3 text-left font-normal ${
                    !fieldProps.value ? "text-muted-foreground" : ""
                  }`}
                >
                  {fieldProps.value ? (
                    format(fieldProps.value, "PPP", {
                      locale: lang === "ar" ? ar : enUS,
                    })
                  ) : (
                    <span>{t("form-pick-date")}</span>
                  )}
                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
            </FormControl>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                captionLayout="dropdown"
                fromYear={fromYear.getFullYear()}
                toYear={toYear.getFullYear()}
                selected={fieldProps.value}
                onSelect={fieldProps.onChange}
                disabled={(date) => date < new Date("1900-01-01")}
                initialFocus
                locale={lang === "ar" ? ar : enUS}
              />
            </PopoverContent>
          </Popover>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
