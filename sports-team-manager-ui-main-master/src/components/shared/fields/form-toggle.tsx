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
import { Switch } from "../../ui/switch"; // Ensure this is correctly imported

export const FormToggle = <T extends Record<string, any>>({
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
    formState: { errors },
    control,
  } = useFormContext<T>();
  const { t } = useTranslation(lang, "form");

  const fieldError = errors[fieldName]?.message as string | undefined;

  const isRtl = lang === "ar";
  return (
    <FormField
      key={fieldName}
      control={control}
      name={fieldName}
      {...props}
      render={({ field: fieldProps }) => (
        <FormItem>
          <div className="flex items-center space-x-4">
            <FormLabel>
              {t(label)} {required && <span className="text-red-500">*</span>}
            </FormLabel>
            <FormControl>
              <div
                className={`flex items-center ${
                  isRtl ? "flex-row-reverse space-x-reverse" : "space-x-3"
                }`}
              >
                <Switch
                  checked={fieldProps.value}
                  className={`bg-red-500 ${
                    fieldError ? " border border-red-600" : ""
                  } ${lang === "ar" ? "flex-row-reverse rtl-switch" : ""}`}
                  onCheckedChange={fieldProps.onChange}
                  {...props}
                />
              </div>
            </FormControl>
          </div>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
