"use client";
import { useTranslation } from "@/app/i18n/client";
import { MultiSelect } from "@/components/ui/multi-select";
import { InfoIcon } from "lucide-react";
import { Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

export const FormMultiSelect = <T extends Record<string, any>>({
  fieldName,
  label,
  placeholder,
  lang,
  options = [],
  required = false,
  description,
  disabled = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  placeholder?: string;
  lang: string;
  options: { value: string; label: string }[];
  description?: string;
  required?: boolean;
  disabled?: boolean;
}) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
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
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <MultiSelect
              modalPopover
              options={
                options ??
                [].map((option) => ({
                  value: option.value,
                  label: t(option.label),
                }))
              }
              className={`border ${
                fieldError ? "border-red-600" : "border-gray-300"
              } rounded-md p-2`}
              onValueChange={fieldProps.onChange}
              defaultValue={fieldProps.value}
              placeholder={t(placeholder || "Select options")}
              disabled={disabled}
              {...props}
            />
          </FormControl>
          {description && (
            <FormDescription className="flex items-start gap-1">
              <InfoIcon className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{t(description)}</span>
            </FormDescription>
          )}
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
