"use client";

import { deletePenaltyDocument } from "@/actions/penalty/delete-penalty-document";
import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { PenaltyType } from "@/data/PenaltyType.enum";
import { cn } from "@/utils/class-names";
import { formatDate } from "@/utils/format-date";
import {
  AlertTriangle,
  Calendar,
  Clock,
  Clock3,
  DollarSign,
  Download,
  ExternalLink,
  FileText,
  FileWarning,
  Gavel,
  MapPin,
  Trash2,
  User,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaFile,
  FaFileAlt,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";

interface PenaltyDetailsDialogProps {
  penalty: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function PenaltyDetailsDialog({
  penalty,
  open,
  onOpenChange,
  lang,
}: PenaltyDetailsDialogProps) {
  if (!penalty?.id) {
    return null;
  }
  const { t } = useTranslation(lang, "table");
  const {
    id,
    team,
    user,
    reason,
    resolutionDate,
    penaltyType,
    playground,
    match,
    fromDate,
    toDate,
    fineAmount,
    documents,
    createdAt,
  } = penalty;

  const [selectedDocument, setSelectedDocument] = useState(
    documents && documents.length > 0 ? documents[0] : null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [documentsList, setDocumentsList] = useState<string[]>(documents || []);

  // Handle document deletion
  const handleDeleteDocument = async (documentUrl: string) => {
    try {
      setIsDeleting(true);
      const res = await deletePenaltyDocument(id, documentUrl);

      if (res.status) {
        toast.success(t("document-deleted"));

        // Update local state
        const updatedDocuments = documentsList.filter(
          (doc) => doc !== documentUrl,
        );
        setDocumentsList(updatedDocuments);

        // If the deleted document was selected, select another one
        if (selectedDocument === documentUrl && updatedDocuments.length > 0) {
          setSelectedDocument(updatedDocuments[0]);
        } else if (updatedDocuments.length === 0) {
          setSelectedDocument(null);
        }
      } else {
        toast.error(t("document-not-deleted"));
      }
    } catch (error) {
      console.error("Failed to delete document:", error);
      toast.error(t("error-deleting-document"));
    } finally {
      setIsDeleting(false);
    }
  };

  // Get file icon based on file extension
  const getFileIcon = (filename: string) => {
    const extension = filename.split(".").pop()?.toLowerCase();

    switch (extension) {
      case "pdf":
        return <FaFilePdf className="h-5 w-5 text-red-500" />;
      case "doc":
      case "docx":
        return <FaFileWord className="h-5 w-5 text-blue-500" />;
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
        return <FaFileImage className="h-5 w-5 text-green-500" />;
      case "txt":
        return <FaFileAlt className="h-5 w-5 text-gray-500" />;
      default:
        return <FaFile className="h-5 w-5 text-gray-500" />;
    }
  };

  // Format document name for display
  const formatDocumentName = (path: string) => {
    // Extract filename from path
    const filename = path.split("/").pop() || path;
    // Limit to 20 characters
    return filename.length > 20 ? filename.substring(0, 17) + "..." : filename;
  };

  // Get badge style based on penalty type
  const getPenaltyTypeColor = () => {
    switch (penaltyType) {
      case PenaltyType.SUSPENSIONS:
        return "bg-red-50 text-red-700 border-red-200";
      case PenaltyType.WARNING:
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case PenaltyType.FINES:
        return "bg-blue-50 text-blue-700 border-blue-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  // Get icon for penalty type
  const getPenaltyTypeIcon = () => {
    switch (penaltyType) {
      case PenaltyType.SUSPENSIONS:
        return <Clock3 className="h-5 w-5 text-red-500" />;
      case PenaltyType.WARNING:
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case PenaltyType.FINES:
        return <DollarSign className="h-5 w-5 text-blue-500" />;
      default:
        return <FileWarning className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:max-w-3xl max-h-[85vh]">
        <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Gavel className="h-5 w-5 text-red-500" />
              <DialogTitle className="text-xl font-semibold">
                {reason}
              </DialogTitle>
              <Badge
                variant="outline"
                className={`ml-auto ${getPenaltyTypeColor()}`}
              >
                <div className="flex items-center gap-1.5">
                  {getPenaltyTypeIcon()}
                  <span>{t(penaltyType)}</span>
                </div>
              </Badge>
            </div>
            {user && (
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <User className="h-3 w-3" />
                {user.firstName} {user.lastName}
              </p>
            )}
          </DialogHeader>

          <div className="mt-4 space-y-6">
            {/* Documents Section */}
            {documentsList && documentsList.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <FileText className="h-5 w-5 text-violet-500" />
                  {t("documents")}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Document Preview */}
                  <div className="border rounded-lg overflow-hidden p-4 bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center min-h-[200px]">
                    {selectedDocument && (
                      <>
                        <div className="flex flex-col items-center justify-center p-4 gap-3">
                          {getFileIcon(selectedDocument)}
                          <span className="text-center font-medium break-all">
                            {formatDocumentName(selectedDocument)}
                          </span>
                        </div>
                        <div className="flex gap-2 mt-4">
                          <Button size="sm" variant="outline" asChild>
                            <a
                              href={`${selectedDocument}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                            >
                              <Download className="h-4 w-4 mr-2" />
                              {t("download")}
                            </a>
                          </Button>
                          <Button size="sm" asChild>
                            <a
                              href={`${selectedDocument}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4 mr-2" />
                              {t("view")}
                            </a>
                          </Button>
                        </div>
                        <div className="mt-4">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() =>
                              handleDeleteDocument(selectedDocument)
                            }
                            disabled={isDeleting}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            {isDeleting ? t("deleting") : t("delete")}
                          </Button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Document List */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="p-3 bg-gray-100 dark:bg-gray-800 border-b">
                      <h4 className="font-medium">{t("all-documents")}</h4>
                    </div>
                    <div className="max-h-[200px] overflow-y-auto">
                      {documentsList.map((doc: string, index: number) => (
                        <div
                          key={index}
                          className={`p-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer border-b last:border-b-0 ${
                            selectedDocument === doc
                              ? "bg-blue-50 dark:bg-blue-900/20"
                              : ""
                          }`}
                          onClick={() => setSelectedDocument(doc)}
                        >
                          {getFileIcon(doc)}
                          <span className="truncate flex-1">
                            {formatDocumentName(doc)}
                          </span>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-7 w-7 text-red-500 opacity-0 group-hover:opacity-100 hover:opacity-100 focus:opacity-100"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteDocument(doc);
                            }}
                            disabled={isDeleting}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {documentsList && documentsList.length > 0 && <Separator />}

            {/* Penalty Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{t("team")}</p>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {team?.name || t("team-not-specified")}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  {t("resolution-date")}
                </p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">
                    {formatDate(resolutionDate, "DD MMM, YYYY", lang)}
                  </span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  {t("playground")}
                </p>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{playground}</span>
                </div>
              </div>

              {match && (
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("match")}</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{match.name}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Specific Penalty Type Details */}
            <Separator />
            <div className="space-y-4">
              <h3 className="text-lg font-medium">{t("penalty-details")}</h3>

              <div
                className={cn(
                  "p-6 rounded-lg",
                  penaltyType === PenaltyType.SUSPENSIONS && "bg-red-50",
                  penaltyType === PenaltyType.WARNING && "bg-yellow-50",
                  penaltyType === PenaltyType.FINES && "bg-blue-50",
                )}
              >
                {penaltyType === PenaltyType.SUSPENSIONS && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-red-600" />
                        <span className="font-medium text-red-800">
                          {t("suspension-period")}
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 bg-white rounded-lg p-4">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("from-date")}
                        </p>
                        <div className="font-medium">
                          {fromDate
                            ? formatDate(fromDate, "DD MMM, YYYY", lang)
                            : t("no-details")}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">
                          {t("to-date")}
                        </p>
                        <div className="font-medium">
                          {toDate
                            ? formatDate(toDate, "DD MMM, YYYY", lang)
                            : t("no-details")}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {penaltyType === PenaltyType.FINES && fineAmount && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-5 w-5 text-blue-600" />
                        <span className="font-medium text-blue-800">
                          {t("fine-details")}
                        </span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        {t("fine-amount")}
                      </p>
                      <div className="font-bold text-xl">{fineAmount}</div>
                    </div>
                  </div>
                )}

                {penaltyType === PenaltyType.WARNING && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-yellow-600" />
                        <span className="font-medium text-yellow-800">
                          {t("warning-details")}
                        </span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <p className="text-gray-700">{reason}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Additional Information */}
            <Separator />
            <div className="text-sm text-muted-foreground">
              <p>
                {t("created-at")}:{" "}
                {formatDate(createdAt, "DD MMM YYYY, hh:mm A", lang)}
              </p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
