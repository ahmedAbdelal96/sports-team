"use client";
import { useTranslation } from "@/app/i18n/client";
import { Path, useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { Textarea } from "../../ui/textarea"; // Ensure this is correctly imported

export const FormTextarea = <T extends Record<string, any>>({
  fieldName,
  label,
  placeholder,
  lang,
  required = false,
  ...props
}: {
  fieldName: Path<T>;
  label: string;
  placeholder?: string;
  lang: string;
  required?: boolean;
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
            <Textarea
              {...fieldProps}
              placeholder={t(placeholder || "Enter text here...")}
              className={`border ${
                fieldError ? "border-red-600!" : "border-gray-300!"
              } rounded-md p-2`}
            />
          </FormControl>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
