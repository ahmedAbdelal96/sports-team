"use client";
import { useTranslation } from "@/app/i18n/client";
import { AutoComplete } from "@/components/ui/auto-complete";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

export const FormAutocomplete = ({
  fieldName,
  label,
  lang,
  options = [],
  searchValue,
  onSearchValueChange,
  isLoading = false,
  required = false,
  ...props
}: {
  fieldName: string;
  label: string;
  lang: string;
  options: { value: string; label: string }[];
  searchValue: string;
  onSearchValueChange: (value: string) => void;
  isLoading?: boolean;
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
            <AutoComplete
              selectedValue={fieldProps.value}
              onSelectedValueChange={fieldProps.onChange}
              searchValue={searchValue}
              onSearchValueChange={onSearchValueChange}
              items={options}
              isLoading={isLoading}
              emptyMessage={t("form-no-results")}
              {...props}
            />
          </FormControl>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
