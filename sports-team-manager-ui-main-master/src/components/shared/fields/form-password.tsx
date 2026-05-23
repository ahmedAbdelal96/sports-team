"use client";
import { useTranslation } from "@/app/i18n/client";
import { PasswordInput } from "@/components/ui/password-input";
import { Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

export const FormPassword = <T extends Record<string, any>>({
  fieldName,
  label,
  placeholder,
  lang,
  onChange,
  required = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  lang: string;
  required?: boolean;
  onChange?: (e: any) => void;
  placeholder?: string;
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
            <PasswordInput
              {...fieldProps}
              placeholder={t(placeholder)}
              onChange={(e) => {
                fieldProps.onChange(e);
                if (onChange) {
                  onChange(e);
                }
              }}
              className={`border ${
                fieldError ? "border-red-600" : "border-gray-300"
              } rounded-md p-2`}
            />
          </FormControl>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
