"use client";
import { useTranslation } from "@/app/i18n/client";
import { Avatar } from "@files-ui/react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

export const FormAvatar = ({
  fieldName,
  label,
  defaultImage,
  lang,
  required = false,
  ...props
}: {
  fieldName: string;
  label: string;
  defaultImage?: string;
  lang: string;
  required?: boolean;
}) => {
  const form = useFormContext();
  const { t } = useTranslation(lang, "form");
  const [imgSource, setImgSource] = useState<File | string | null>(
    defaultImage || null
  );

  const handleAvatarChange = (selectedFile: File) => {
    setImgSource(selectedFile);
    form.setValue(fieldName, selectedFile);
  };

  return (
    <FormField
      key={fieldName}
      control={form.control}
      name={fieldName}
      {...props}
      render={() => (
        <FormItem>
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Avatar
              variant="circle"
              src={imgSource}
              onChange={handleAvatarChange}
              label={t("form-upload-avatar")}
              emptyLabel={t("form-upload-avatar")}
              changeLabel={t("form-change-avatar")}
              accept=".png,.jpg,.jpeg,.svg,.webp"
              alt={t("form-avatar-alt")}
              {...props}
            />
          </FormControl>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
