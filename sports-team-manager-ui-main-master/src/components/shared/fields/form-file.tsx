"use client";
import { useTranslation } from "@/app/i18n/client";
import { Dropzone, ExtFile, FileMosaic } from "@files-ui/react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

export const FormFile = ({
  fieldName,
  label,
  placeholder,
  lang,
  accept = "image/*,.pdf",
  maxFiles = 1,
  required = false,
  ...props
}: {
  fieldName: string;
  label: string;
  placeholder?: string;
  lang: string;
  accept?: string;
  maxFiles?: number;
  required?: boolean;
}) => {
  const form = useFormContext();
  const { t } = useTranslation(lang, "form");
  const [files, setFiles] = useState<ExtFile[]>([]);

  const handleFileChange = (incomingFiles: ExtFile[]) => {
    setFiles(incomingFiles);
    const justFiles = incomingFiles.map((f) => f.file);
    form.setValue(fieldName, justFiles); // send pure files to the form
  };

  const handleFileDelete = (fileIndex: number) => {
    const updatedFiles = files.filter((_, index) => index !== fileIndex);
    setFiles(updatedFiles);
    const justFiles = updatedFiles.map((f) => f.file);
    form.setValue(fieldName, justFiles);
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
            <Dropzone
              onChange={handleFileChange}
              value={files}
              accept={accept}
              maxFiles={maxFiles}
              label={t(placeholder || "Upload files")}
              autoClean
            >
              {files.map((file, index) => (
                <FileMosaic
                  key={index}
                  file={file.file}
                  onDelete={() => handleFileDelete(index)}
                  info
                />
              ))}
            </Dropzone>
          </FormControl>
          <FormMessage className="text-red-500" t={t} />
        </FormItem>
      )}
    />
  );
};
