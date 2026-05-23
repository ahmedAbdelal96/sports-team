"use client";

import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import React from "react";
import {
  getFileType,
  getFileTypeName,
  isImage,
  isPdf,
  openFileInNewTab,
} from "./file-utils";

interface FilePreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentFile: any;
  currentIndex: number;
  categoryType: string | null;
  categoryFiles: any[];
  onNavigate: (direction: "next" | "prev") => void;
  getFileTypeIcon: (fileType: string, size: number) => React.ReactNode;
  lang?: string;
}

export function FilePreviewModal({
  open,
  onOpenChange,
  currentFile,
  currentIndex,
  categoryType,
  categoryFiles,
  onNavigate,
  getFileTypeIcon,
  lang = "en",
}: FilePreviewModalProps) {
  const { t } = useTranslation(lang, "common");

  if (!currentFile) return null;

  const hasMultipleFiles = categoryFiles.length > 1;
  const fileUrl =
    typeof currentFile === "string" ? currentFile : currentFile.url || "";
  const fileName =
    currentFile.name || currentFile.originalName || t("File Preview");

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="text-lg">{fileName}</DialogTitle>
          <div className="flex items-center space-x-2 mx-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => openFileInNewTab(currentFile)}
              title={t("Open in new tab")}
            >
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="flex-grow overflow-auto bg-black/5 p-2 relative">
          {currentFile && (
            <div className="flex justify-center items-center min-h-[400px]">
              {isImage(getFileType(currentFile)) ? (
                <div className="relative max-h-[70vh] max-w-full">
                  <img
                    src={
                      typeof currentFile === "string"
                        ? currentFile
                        : currentFile.url || ""
                    }
                    alt={t("Preview")}
                    className="max-h-[70vh] max-w-full object-contain"
                  />
                </div>
              ) : isPdf(getFileType(currentFile)) ? (
                <div className="w-full h-[70vh]">
                  <iframe
                    src={`${
                      typeof currentFile === "string"
                        ? currentFile
                        : currentFile.url || ""
                    }#view=FitH&toolbar=0&navpanes=0`}
                    className="w-full h-full border-none"
                    title={t("PDF preview")}
                    sandbox="allow-scripts allow-same-origin"
                  />
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    {t("If the PDF doesnot display correctly, you can")}
                    <Button
                      variant="link"
                      size="sm"
                      className="px-1 h-auto"
                      onClick={() => openFileInNewTab(currentFile)}
                    >
                      {t("open it in a new tab")}
                    </Button>
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 border rounded-lg bg-background/50">
                  {getFileTypeIcon(getFileType(currentFile), 16)}
                  <div className="mt-4 text-center">
                    <h3 className="text-lg font-medium mb-1">
                      {getFileTypeName(currentFile)}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {t("This file type cannot be previewed in the browser")}
                    </p>
                    <div className="flex gap-2 justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openFileInNewTab(currentFile)}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {t("Open in new tab")}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation buttons */}
          {hasMultipleFiles && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                onClick={() => onNavigate("prev")}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur-sm"
                onClick={() => onNavigate("next")}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>

        <DialogFooter className="flex justify-between items-center border-t p-2">
          <div className="text-sm text-muted-foreground">
            {hasMultipleFiles && (
              <>
                {currentIndex + 1} {t("of")} {categoryFiles.length}
              </>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => openFileInNewTab(currentFile)}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              {t("Open")}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
