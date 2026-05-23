"use client";

import { useTranslation } from "@/app/i18n/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Archive,
  Eye,
  File,
  FileJson,
  FileSpreadsheet,
  FileText,
  Search,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import {
  getFileExtension,
  getFileThumbnail,
  getFileType,
  getFileTypeName,
  isImage,
  isPdf,
} from "./file-utils";

interface FileGridProps {
  files: any[];
  fileType: string;
  categoryIndex: number;
  onPreview: (file: any, categoryIndex: number, fileIndex: number) => void;
  onDelete: (fileUrl: string) => void;
  isDeleting: boolean;
  lang?: string;
}

export function FileGrid({
  files,
  fileType,
  categoryIndex,
  onPreview,
  onDelete,
  isDeleting,
  lang = "en",
}: FileGridProps) {
  const { t } = useTranslation(lang, "common");
  const [fileToDelete, setFileToDelete] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Confirmation handlers
  const confirmDelete = () => {
    if (fileToDelete) {
      onDelete(fileToDelete);
      setFileToDelete(null);
    }
    setShowDeleteConfirm(false);
  };

  const cancelDelete = () => {
    setFileToDelete(null);
    setShowDeleteConfirm(false);
  };

  const handleDeleteClick = (e: React.MouseEvent, file: any) => {
    e.stopPropagation();
    setFileToDelete(file);
    setShowDeleteConfirm(true);
  };

  if (files.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-4 text-center border border-dashed rounded-lg">
        <FileText className="h-7 w-7 text-muted-foreground mb-1" />
        <p className="text-sm text-muted-foreground">{t("No files")}</p>
      </div>
    );
  }

  // Get file type icon based on file mime type
  const getFileTypeIcon = (fileType: string, size = 4) => {
    if (!fileType) return <FileText className={`h-${size} w-${size}`} />;

    if (fileType.includes("image")) {
      return <File className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("pdf")) {
      return <File className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("spreadsheet") || fileType.includes("excel")) {
      return <FileSpreadsheet className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("zip") || fileType.includes("rar")) {
      return <Archive className={`h-${size} w-${size}`} />;
    } else if (
      fileType.includes("javascript") ||
      fileType.includes("html") ||
      fileType.includes("css") ||
      fileType.includes("json")
    ) {
      return <FileJson className={`h-${size} w-${size}`} />;
    }

    return <FileText className={`h-${size} w-${size}`} />;
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {files.map((file: any, fileIndex) => {
          const fileType = getFileType(file);
          const isImageFile = isImage(fileType);
          const isPdfFile = isPdf(fileType);
          const fileName =
            file.name ||
            file.originalName ||
            `${t("Document")} ${fileIndex + 1}`;
          const fileExtension = getFileExtension(file);
          const thumbnailUrl = getFileThumbnail(file);

          return (
            <div
              key={fileIndex}
              className="relative group overflow-hidden rounded-md border hover:shadow-md transition-shadow"
            >
              {/* File preview or icon - smaller size */}
              <div
                className="aspect-[4/3] bg-muted flex items-center justify-center cursor-pointer relative"
                onClick={() => onPreview(file, categoryIndex, fileIndex)}
              >
                {thumbnailUrl ? (
                  <div className="relative w-full h-full">
                    {typeof thumbnailUrl === "string" ? (
                      <img
                        src={thumbnailUrl}
                        alt={fileName}
                        className={`w-full h-full object-cover hover:opacity-90 transition-opacity ${
                          isPdfFile ? "object-contain bg-white p-1" : ""
                        }`}
                      />
                    ) : (
                      <Image
                        src={thumbnailUrl}
                        alt={fileName}
                        fill
                        className={`object-cover hover:opacity-90 transition-opacity ${
                          isPdfFile ? "object-contain bg-white p-1" : ""
                        }`}
                      />
                    )}

                    {/* Preview indicator */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                      <Search className="h-5 w-5 text-white" />
                      <span className="ml-1 text-white text-xs font-medium">
                        {t("Preview")}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full w-full hover:bg-accent/50 transition-colors">
                    {getFileTypeIcon(fileType, 6)}
                    <Badge variant="outline" className="mt-1 text-[10px] px-1">
                      {fileExtension}
                    </Badge>

                    <span className="text-[10px] text-muted-foreground mt-1">
                      {getFileTypeName(file)}
                    </span>

                    {/* Preview indicator */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                      <Search className="h-5 w-5 text-white" />
                      <span className="ml-1 text-white text-xs font-medium">
                        {t("Preview")}
                      </span>
                    </div>
                  </div>
                )}

                {/* Overlay action buttons */}
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-background/80 backdrop-blur-sm rounded p-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-foreground"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreview(file, categoryIndex, fileIndex);
                    }}
                  >
                    <Eye className="h-3 w-3" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 text-destructive"
                    disabled={isDeleting}
                    onClick={(e) => handleDeleteClick(e, file)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* File name - more compact */}
              <div className="p-1.5">
                <p className="text-xs font-medium truncate" title={fileName}>
                  {fileName}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
              {t("Confirm Delete")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("Are you sure you want to delete this file?")}{" "}
              {t("This action cannot be undone.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              className="bg-muted text-foreground hover:bg-muted/90"
              onClick={cancelDelete}
            >
              {t("Cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-white hover:bg-destructive/90"
            >
              {t("Delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
