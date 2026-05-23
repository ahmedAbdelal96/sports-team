"use client";
import { useTranslation } from "@/app/i18n/client";
import { TimePickerString } from "@/components/ui/timepicker-string";
import { CalendarIcon, InfoIcon } from "lucide-react";
import { Path, useFormContext } from "react-hook-form";
import { Button } from "../../ui/button";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";

export const FormTimePicker = <T extends Record<string, any>>({
  fieldName,
  label,
  lang,
  required = false,
  description,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  lang: string;
  required?: boolean;
  description?: string;
}) => {
  const {
    formState: { errors },
    control,
  } = useFormContext<T>();

  const { t } = useTranslation(lang, "form");

  const fieldError = errors[fieldName]?.message as string | undefined;

  return (
    <FormField
      key={fieldName}
      control={control}
      name={fieldName}
      {...props}
      render={({ field: fieldProps }) => (
        <FormItem>
          {/* Ensure label is above the trigger */}
          <div className="flex flex-col gap-1">
            <FormLabel>
              {t(label)} {required && <span className="text-red-500">*</span>}
            </FormLabel>
            <FormControl>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={`justify-start text-left font-normal ${
                      !fieldProps.value ? "text-muted-foreground" : ""
                    }`}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {fieldProps.value ? (
                      fieldProps.value
                    ) : (
                      <span>{t("form-pick-time")}</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-3">
                  <TimePickerString
                    defaultValue={fieldProps.value}
                    onChange={fieldProps.onChange}
                  />
                </PopoverContent>
              </Popover>
            </FormControl>
            {description && (
              <FormDescription className="flex items-start gap-1">
                <InfoIcon className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>{t(description)}</span>
              </FormDescription>
            )}
          </div>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
