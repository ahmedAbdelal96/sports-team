"use client";

import { deleteMatchDocument } from "@/actions/match/delete-match-document";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Match } from "@/types/match";
import { cn } from "@/utils/class-names";
import { formatDate } from "@/utils/format-date";
import {
  Calendar,
  CheckCircle,
  Clock,
  Download,
  ExternalLink,
  FileText,
  FileWarning,
  MapPin,
  MinusCircle,
  Trash2,
  Trophy,
  User,
  Users,
  XCircle,
} from "lucide-react";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { FaFileAlt } from "react-icons/fa";
import {
  FaFile,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
  FaFutbol,
} from "react-icons/fa6";

interface MatchDetailsDialogProps {
  match: Match;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function MatchDetailsDialog({
  match,
  open,
  onOpenChange,
  lang,
}: MatchDetailsDialogProps) {
  const { t } = useTranslation(lang, "common");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  const {
    id,
    name,
    arabicName,
    team,
    league,
    hall,
    date,
    opponent,
    score,
    resultType,
    mainPlayers,
    subPlayers,
    administratives,
    documents: matchDocuments,
    createdAt,
    updatedAt,
  } = match;
  console.log(match);
  const hasScore = !!score;
  const displayName = lang === "ar" ? arabicName || name : name || arabicName;
  const location = hall?.name || "";

  // Convert documents to array if it's not already
  const documentsList = Array.isArray(matchDocuments)
    ? matchDocuments
    : matchDocuments
    ? [matchDocuments]
    : [];

  // Set first document as selected when dialog opens
  useState(() => {
    if (documentsList.length > 0) {
      setSelectedDocument(documentsList[0]);
    }
  });

  // Get the appropriate icon for the result type
  const getResultIcon = () => {
    switch (resultType) {
      case "WIN":
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case "LOSE":
        return <XCircle className="h-5 w-5 text-red-600" />;
      case "DRAW":
        return <MinusCircle className="h-5 w-5 text-yellow-600" />;
      default:
        return null;
    }
  };

  // Get the text label for the result type
  const getResultLabel = () => {
    switch (resultType) {
      case "WIN":
        return t("result-type-win");
      case "LOSE":
        return t("result-type-loss");
      case "DRAW":
        return t("result-type-draw");
      default:
        return "";
    }
  };

  // Get the style classes for the result type
  const getResultClasses = () => {
    switch (resultType) {
      case "WIN":
        return "bg-green-50 text-green-700 border-green-200";
      case "LOSE":
        return "bg-red-50 text-red-700 border-red-200";
      case "DRAW":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  // Confirm document deletion
  const confirmDeleteDocument = (documentUrl: string) => {
    setDocumentToDelete(documentUrl);
    setShowDeleteConfirm(true);
  };

  // Handle document deletion
  const handleDeleteDocument = async () => {
    if (!id || !documentToDelete) return;

    startDeleteTransition(async () => {
      try {
        const response = await deleteMatchDocument(id, documentToDelete);

        if (response.status) {
          toast.success("Document deleted successfully");

          // If the deleted document was the selected one, clear selection
          if (selectedDocument === documentToDelete) {
            setSelectedDocument(null);
          }

          // Close the confirm dialog
          setShowDeleteConfirm(false);
          setDocumentToDelete(null);

          // Refresh the dialog by closing and reopening
          onOpenChange(false);
        } else {
          toast.error(response.message || "Failed to delete document");
          setShowDeleteConfirm(false);
        }
      } catch (error) {
        console.error("Error deleting document:", error);
        toast.error("An error occurred while deleting the document");
        setShowDeleteConfirm(false);
      }
    });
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

  // Handle document download
  const handleDownload = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <>
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              document.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteDocument}
              disabled={isDeleting}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="md:max-w-4xl max-h-[85vh]">
          <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <FaFutbol className="h-5 w-5 text-green-500" />
                <DialogTitle className="text-xl font-semibold">
                  {displayName}
                </DialogTitle>
              </div>
              {team && (
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {lang === "ar"
                    ? team.arabicName || team.name
                    : team.name || team.arabicName}
                </p>
              )}
            </DialogHeader>

            <div className="mt-4 space-y-6">
              {/* Match Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("Date")}</p>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {formatDate(date, "DD MMM, YYYY", lang)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {formatDate(date, "HH:mm", lang)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{t("vs")}</p>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{opponent}</span>
                  </div>
                </div>

                {location && (
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      {t("Location")}
                    </p>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{location}</span>
                    </div>
                  </div>
                )}

                {league && (
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      {t("League")}
                    </p>
                    <div className="flex items-center gap-2">
                      <Trophy className="h-4 w-4 text-amber-500" />
                      <span className="font-medium">
                        {lang === "ar"
                          ? league.arabicName || league.name
                          : league.name || league.arabicName}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Score Section */}
              {hasScore && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">{t("Result")}</h3>
                      {resultType && (
                        <Badge variant="outline" className={getResultClasses()}>
                          <div className="flex items-center gap-1.5">
                            {getResultIcon()}
                            <span>{getResultLabel()}</span>
                          </div>
                        </Badge>
                      )}
                    </div>

                    <div
                      className={cn(
                        "p-6 rounded-lg",
                        resultType === "WIN" && "bg-green-50",
                        resultType === "LOSE" && "bg-red-50",
                        resultType === "DRAW" && "bg-yellow-50",
                        !resultType && "bg-gray-50"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        {/* Team Side */}
                        <div className="flex-1 text-center">
                          <div className="text-base font-medium mb-2">
                            {team?.name || t("our-team")}
                          </div>
                          <div
                            className={cn(
                              "inline-flex items-center justify-center rounded-full h-12 w-12",
                              resultType === "WIN" &&
                                "bg-green-100 border-2 border-green-300",
                              !resultType && "bg-white"
                            )}
                          >
                            <FaFutbol className="h-6 w-6 text-green-600" />
                          </div>
                        </div>

                        {/* Score in center */}
                        <div
                          className={cn(
                            "mx-4 px-6 py-3 rounded-lg font-bold text-3xl",
                            resultType === "WIN" &&
                              "bg-green-100 border-2 border-green-300",
                            resultType === "LOSE" &&
                              "bg-red-100 border-2 border-red-300",
                            resultType === "DRAW" &&
                              "bg-yellow-100 border-2 border-yellow-300",
                            !resultType && "bg-white border-2 border-gray-200"
                          )}
                        >
                          {score}
                        </div>

                        {/* Opponent Side */}
                        <div className="flex-1 text-center">
                          <div className="text-base font-medium mb-2">
                            {opponent}
                          </div>
                          <div
                            className={cn(
                              "inline-flex items-center justify-center rounded-full h-12 w-12",
                              resultType === "LOSE" &&
                                "bg-red-100 border-2 border-red-300",
                              !resultType && "bg-white"
                            )}
                          >
                            <User className="h-6 w-6 text-blue-600" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              <Separator />

              {/* Team Selection */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Users className="h-5 w-5 text-violet-500" />
                  {t("form-team-selection")}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Main Players */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-green-700 flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {t("form-main-players")} ({mainPlayers?.length || 0})
                    </h4>
                    <div className="border rounded-lg p-3 min-h-[120px] bg-green-50">
                      {mainPlayers && mainPlayers.length > 0 ? (
                        <div className="space-y-1">
                          {mainPlayers.map((player, index) => (
                            <div
                              key={player.id}
                              className="text-sm flex items-center gap-2"
                            >
                              <span className="text-green-600 font-medium">
                                {index + 1}.
                              </span>
                              <span>{player.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center text-muted-foreground text-sm py-8">
                          {t("no-players-selected")}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sub Players */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-blue-700 flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {t("form-sub-players")} ({subPlayers?.length || 0})
                    </h4>
                    <div className="border rounded-lg p-3 min-h-[120px] bg-blue-50">
                      {subPlayers && subPlayers.length > 0 ? (
                        <div className="space-y-1">
                          {subPlayers.map((player, index) => (
                            <div
                              key={player.id}
                              className="text-sm flex items-center gap-2"
                            >
                              <span className="text-blue-600 font-medium">
                                {index + 1}.
                              </span>
                              <span>{player.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center text-muted-foreground text-sm py-8">
                          {t("no-players-selected")}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Administrative Staff */}
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm text-purple-700 flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {t("form-administratives")} (
                      {administratives?.length || 0})
                    </h4>
                    <div className="border rounded-lg p-3 min-h-[120px] bg-purple-50">
                      {administratives && administratives.length > 0 ? (
                        <div className="space-y-1">
                          {administratives.map((admin, index) => (
                            <div
                              key={admin.id}
                              className="text-sm flex items-center gap-2"
                            >
                              <span className="text-purple-600 font-medium">
                                {index + 1}.
                              </span>
                              <span>{admin.name}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center text-muted-foreground text-sm py-8">
                          {t("no-staff-selected")}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Documents Section */}
              {documentsList && documentsList.length > 0 && (
                <>
                  <Separator />
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium flex items-center gap-2">
                      <FileText className="h-5 w-5 text-violet-500" />
                      {t("Documents")}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Document Preview */}
                      <div className="border rounded-lg overflow-hidden p-4 bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center min-h-[200px]">
                        {selectedDocument ? (
                          <>
                            <div className="flex flex-col items-center justify-center p-4 gap-3">
                              {getFileIcon(selectedDocument)}
                              <span className="text-center font-medium break-all">
                                {formatDocumentName(selectedDocument)}
                              </span>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Button
                                size="sm"
                                onClick={() => handleDownload(selectedDocument)}
                                className="flex items-center gap-1"
                              >
                                <Download className="h-4 w-4" />
                                Download
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  window.open(selectedDocument, "_blank")
                                }
                                className="flex items-center gap-1"
                              >
                                <ExternalLink className="h-4 w-4" />
                                Open
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() =>
                                  confirmDeleteDocument(selectedDocument)
                                }
                                className="flex items-center gap-1"
                                disabled={isDeleting}
                              >
                                <Trash2 className="h-4 w-4" />
                                Delete
                              </Button>
                            </div>
                          </>
                        ) : (
                          <div className="text-center text-muted-foreground">
                            <FileWarning className="h-8 w-8 mx-auto mb-2" />
                            <p>Select a document to preview</p>
                          </div>
                        )}
                      </div>

                      {/* Documents List */}
                      <div className="border rounded-lg overflow-hidden">
                        <div className="p-3 bg-gray-100 dark:bg-gray-800 border-b">
                          <h4 className="font-medium">All Documents</h4>
                        </div>
                        <div className="max-h-[200px] overflow-y-auto">
                          {documentsList.map((doc: string, index: number) => (
                            <div
                              key={index}
                              className={`group p-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-900 cursor-pointer border-b last:border-b-0 ${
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
                                  confirmDeleteDocument(doc);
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
                </>
              )}

              {/* Additional Information */}
              <Separator />
              <div className="text-sm text-muted-foreground">
                <p>
                  {t("created-at")}:{" "}
                  {formatDate(createdAt, "DD MMM YYYY, hh:mm A", lang)}
                </p>
                <p>
                  {t("updated-at")}:{" "}
                  {formatDate(updatedAt, "DD MMM YYYY, hh:mm A", lang)}
                </p>
              </div>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
