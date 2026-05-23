"use client";
import { useTranslation } from "@/app/i18n/client";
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
import { Input } from "../../ui/input";

export const FormInput = <T extends Record<string, any>>({
  fieldName,
  label,
  placeholder,
  type,
  lang,
  onChange,
  required = false,
  description,
  disabled = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  type: string;
  lang: string;
  required?: boolean;
  onChange?: (e: any) => void;
  description?: string;
  placeholder?: string;
  disabled?: boolean;
}) => {
  const {
    formState: { errors },
    control,
  } = useFormContext<T>();
  const { t } = useTranslation(lang, "form");

  const fieldError = errors[fieldName]?.message as string | undefined;

  return (
    <FormField
      key={fieldName as string}
      control={control}
      name={fieldName}
      {...props}
      render={({ field: fieldProps }) => (
        <FormItem>
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Input
              {...fieldProps}
              type={type}
              placeholder={t(placeholder)}
              onChange={(e) => {
                fieldProps.onChange(e);
                if (onChange) {
                  onChange(e);
                }
              }}
              disabled={disabled}
              className={`border ${
                fieldError ? "border-red-600" : "border-gray-300"
              } rounded-md p-2`}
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
