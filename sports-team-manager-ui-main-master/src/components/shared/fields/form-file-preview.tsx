"use client";
import { useTranslation } from "@/app/i18n/client";
import { Dropzone, ExtFile, FileMosaic } from "@files-ui/react";
import { Clipboard, Eye, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";

interface ExistingFile {
  id: string;
  url: string;
  name: string;
  type: string;
}

export const FormFilePreview = ({
  fieldName,
  label,
  placeholder,
  lang,
  accept = "image/*,.pdf",
  maxFiles = 5,
  required = false,
  existingFiles = [],
  onExistingFileDelete,
  ...props
}: {
  fieldName: string;
  label: string;
  placeholder?: string;
  lang: string;
  accept?: string;
  maxFiles?: number;
  required?: boolean;
  existingFiles?: ExistingFile[];
  onExistingFileDelete?: (fileId: string) => void;
}) => {
  const form = useFormContext();
  const { t } = useTranslation(lang, "form");
  const [files, setFiles] = useState<ExtFile[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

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

  const handleExistingFileDelete = (fileId: string) => {
    if (onExistingFileDelete) {
      onExistingFileDelete(fileId);
    }
  };

  const openPreview = (url: string, type: string) => {
    setPreviewUrl(url);
    setPreviewType(type);
    setPreviewOpen(true);
  };

  const getFileTypeIcon = (fileType: string) => {
    if (fileType.includes("image")) {
      return <Eye className="h-4 w-4" />;
    }
    return <Clipboard className="h-4 w-4" />;
  };

  const isImage = (type: string) => type.includes("image");

  return (
    <FormField
      key={fieldName}
      control={form.control}
      name={fieldName}
      {...props}
      render={() => (
        <FormItem className="space-y-3">
          <FormLabel>
            {t(label)} {required && <span className="text-red-500">*</span>}
          </FormLabel>

          {/* Existing files */}
          {existingFiles.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {t("existing-files")}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {existingFiles.map((file) => (
                  <div
                    key={file.id}
                    className="flex items-center justify-between gap-2 p-2 border rounded-md"
                  >
                    <div className="flex items-center gap-2 overflow-hidden">
                      {getFileTypeIcon(file.type)}
                      <span className="text-sm truncate">{file.name}</span>
                      {file.type && (
                        <Badge variant="outline" className="text-xs">
                          {file.type.split("/")[1]?.toUpperCase() || "FILE"}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {isImage(file.type) && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => openPreview(file.url, file.type)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => handleExistingFileDelete(file.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* New files upload */}
          <FormControl>
            <Dropzone
              onChange={handleFileChange}
              value={files}
              accept={accept}
              maxFiles={maxFiles}
              label={t(placeholder || "upload-files")}
              autoClean
            >
              {files.map((file, index) => (
                <FileMosaic
                  key={index}
                  file={file.file}
                  onDelete={() => handleFileDelete(index)}
                  info
                  preview
                />
              ))}
            </Dropzone>
          </FormControl>
          <FormMessage className="text-red-500" t={t} />

          {/* Preview Dialog */}
          <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
            <DialogContent className="max-w-3xl">
              <DialogHeader>
                <DialogTitle className="flex justify-between items-center">
                  <span>{t("file-preview")}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setPreviewOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </DialogTitle>
              </DialogHeader>
              {previewUrl && previewType && isImage(previewType) && (
                <div className="flex justify-center">
                  <div className="relative w-full h-[400px]">
                    <Image
                      src={previewUrl}
                      alt="File preview"
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              )}
              {previewUrl && previewType && !isImage(previewType) && (
                <div className="flex flex-col items-center justify-center p-8">
                  <Clipboard className="h-16 w-16 text-muted-foreground mb-4" />
                  <p className="text-center">
                    {t("preview-not-available")}
                    <br />
                    <a
                      href={previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline"
                    >
                      {t("download-file")}
                    </a>
                  </p>
                </div>
              )}
            </DialogContent>
          </Dialog>
        </FormItem>
      )}
    />
  );
};
