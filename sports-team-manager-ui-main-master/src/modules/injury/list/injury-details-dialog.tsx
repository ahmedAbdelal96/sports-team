"use client";

import { deleteInjuryDocument } from "@/actions/injury/delete-injury-document";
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
import { InjuryTypes } from "@/data/injury-types";
import { Injury } from "@/types/injury";
import { formatDate } from "@/utils/format-date";
import {
  Calendar,
  Clock,
  DollarSign,
  Download,
  ExternalLink,
  FileText,
  FileWarning,
  Heart,
  MapPin,
  Trash2,
  User,
} from "lucide-react";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import {
  FaFile,
  FaFileAlt,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
} from "react-icons/fa";

interface InjuryDetailsDialogProps {
  injury: Injury;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: string;
}

export function InjuryDetailsDialog({
  injury,
  open,
  onOpenChange,
  lang,
}: InjuryDetailsDialogProps) {
  const { t } = useTranslation(lang, "common");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<string | null>(null);

  // Extract properties from injury
  const {
    id,
    reason,
    treatmentDuration,
    treatmentCost,
    severity,
    fromDate,
    toDate,
    user,
    team,
    match,
    trainingSession,
    camp,
    fitnessSchedule,
    documents: injuryDocuments,
    createdAt,
    updatedAt,
  } = injury;

  // Convert documents to array if it's not already
  const documentsList = Array.isArray(injuryDocuments)
    ? injuryDocuments
    : injuryDocuments
    ? [injuryDocuments]
    : [];

  // Set first document as selected when dialog opens
  useState(() => {
    if (documentsList.length > 0) {
      setSelectedDocument(documentsList[0]);
    }
  });

  // Function to get badge color based on severity
  const getSeverityColor = () => {
    switch (severity) {
      case InjuryTypes.MINOR:
        return "bg-green-50 text-green-700 border-green-200";
      case InjuryTypes.MODERATE:
        return "bg-yellow-50 text-yellow-700 border-yellow-200";
      case InjuryTypes.SEVERE:
        return "bg-red-50 text-red-700 border-red-200";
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
        const response = await deleteInjuryDocument(id, documentToDelete);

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

  // Helper to get injury place name
  const getInjuryPlaceDetails = () => {
    if (match) return { type: "Match", name: match.name, date: match.date };
    if (trainingSession)
      return {
        type: "Training Session",
        name: trainingSession.name,
        date: trainingSession.startDate,
      };
    if (camp) return { type: "Camp", name: camp.name, date: camp.startDate };
    if (fitnessSchedule)
      return {
        type: "Fitness Schedule",
        name: fitnessSchedule.name,
        date: fitnessSchedule.startDate,
      };
    return null;
  };

  const injuryPlaceDetails = getInjuryPlaceDetails();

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
        <DialogContent className="md:max-w-3xl max-h-[85vh]">
          <ScrollArea className="h-full max-h-[calc(85vh-40px)] pr-4">
            <DialogHeader>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                <DialogTitle className="text-xl font-semibold">
                  {reason || "Injury Details"}
                </DialogTitle>
                <Badge
                  variant="outline"
                  className={`ml-auto ${getSeverityColor()}`}
                >
                  {severity}
                </Badge>
              </div>
              {user && (
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {user.name}
                </p>
              )}
            </DialogHeader>

            <div className="space-y-6 mt-4">
              {/* Treatment Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Treatment Information
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Treatment Duration
                    </p>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{treatmentDuration}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Treatment Cost
                    </p>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{treatmentCost}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">From Date</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {formatDate(fromDate, "DD MMM, YYYY", lang)}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">To Date</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {formatDate(toDate, "DD MMM, YYYY", lang)}
                      </span>
                    </div>
                  </div>
                </div>

                {injuryPlaceDetails && (
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">
                      Injury Place
                    </p>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {injuryPlaceDetails.type}
                        {injuryPlaceDetails.name &&
                          `: ${injuryPlaceDetails.name}`}
                        {injuryPlaceDetails.date &&
                          ` (${formatDate(
                            injuryPlaceDetails.date,
                            "DD MMM, YYYY",
                            lang
                          )})`}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Documents Section */}
              {documentsList && documentsList.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <FileText className="h-5 w-5 text-violet-500" />
                    Documents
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
              )}

              {documentsList && documentsList.length > 0 && <Separator />}

              {/* User & Team Information */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Team</p>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {team?.name || "Team not specified"}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">User</p>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {user ? user.name : "Not assigned"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <Separator />
              <div className="text-sm text-muted-foreground">
                <p>
                  Created: {formatDate(createdAt, "DD MMM YYYY, hh:mm A", lang)}
                </p>
                <p>
                  Last Updated:{" "}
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
