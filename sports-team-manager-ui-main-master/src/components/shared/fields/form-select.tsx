"use client";
import { useTranslation } from "@/app/i18n/client";
import { Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";

export const FormSelect = <T extends Record<string, any>>({
  fieldName,
  label,
  placeholder,
  lang,
  options = [],
  required,
  disabled,
  description,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  placeholder?: string;
  lang: string;
  options: { value: string; label: string }[];
  required?: boolean;
  disabled?: boolean;
  description?: string;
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
          <Select
            onValueChange={fieldProps.onChange}
            defaultValue={fieldProps.value}
            disabled={disabled}
          >
            <FormControl>
              <SelectTrigger
                className={`border ${
                  fieldError ? "border-red-600!" : "border-gray-300!"
                } rounded-md p-2 w-full`}
              >
                <SelectValue
                  placeholder={t(placeholder || "Select an option")}
                />
              </SelectTrigger>
            </FormControl>
            <SelectContent popover="auto">
              {(options ?? []).map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {t(option.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {description && (
            <FormDescription className="text-sm text-gray-500">
              {t(description)}
            </FormDescription>
          )}
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
