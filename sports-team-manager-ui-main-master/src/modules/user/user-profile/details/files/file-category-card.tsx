"use client";

import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Upload } from "lucide-react";
import React, { useRef } from "react";
import { FileGrid } from "./file-grid";

interface FileCategoryCardProps {
  title: string;
  description: string;
  files: any[];
  fileType: string;
  icon: React.ReactNode;
  categoryIndex: number;
  onPreview: (file: any, categoryIndex: number, fileIndex: number) => void;
  onUpload: (fileType: string, files: FileList | null) => void;
  onDelete: (fileUrl: string) => void;
  isUploading: boolean;
  isDeleting: boolean;
  lang?: string;
}

export function FileCategoryCard({
  title,
  description,
  files,
  fileType,
  icon,
  categoryIndex,
  onPreview,
  onUpload,
  onDelete,
  isUploading,
  isDeleting,
  lang = "en",
}: FileCategoryCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useTranslation(lang, "common");

  return (
    <Card className={files.length === 0 ? "opacity-90" : ""}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {icon}
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              <CardDescription className="text-xs">
                {description}
              </CardDescription>
            </div>
          </div>

          <div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
              onChange={(e) => onUpload(fileType, e.target.files)}
              className="hidden"
            />

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {isUploading ? (
                <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5 mr-1" />
              )}
              <span className="text-xs">{t("Upload")}</span>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <FileGrid
          files={files}
          fileType={fileType}
          categoryIndex={categoryIndex}
          onPreview={onPreview}
          onDelete={onDelete}
          isDeleting={isDeleting}
          lang={lang}
        />
      </CardContent>
    </Card>
  );
}
