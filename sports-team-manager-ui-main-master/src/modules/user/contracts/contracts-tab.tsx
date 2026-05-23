"use client";

import { deleteContract } from "@/actions/contracts/delete-contract";
import { deleteContractDocument } from "@/actions/contracts/delete-contract-document";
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
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Contract } from "@/types/contract";
import {
  AlertTriangle,
  CreditCard,
  FileText,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { useState, useTransition } from "react";
import toast from "react-hot-toast";
import { FilePreviewModal } from "../user-profile/details/files/file-preview-modal";
import { ContractFormWrapper } from "./form/contract-form-wrapper";
import { ContractPaymentsWrapper } from "./payments/contract-payments-wrapper";

interface ContractsTabProps {
  userId: string;
  contracts?: Contract[];
  lang?: string;
}

export function ContractsTab({
  userId,
  contracts = [],
  lang = "en",
}: ContractsTabProps) {
  const { t } = useTranslation(lang, "common");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [isDeletingDocument, startDeletingDocumentTransition] = useTransition();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [currentPreviewFile, setCurrentPreviewFile] = useState<string | null>(
    null
  );
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [currentContract, setCurrentContract] = useState<Contract | null>(null);
  const [isDeleteDocumentDialogOpen, setIsDeleteDocumentDialogOpen] =
    useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<{
    contract: Contract;
    document: string;
    index: number;
  } | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [contractToEdit, setContractToEdit] = useState<Contract | undefined>(
    undefined
  );
  const [openPaymentsDialog, setOpenPaymentsDialog] = useState(false);
  const [contractForPayments, setContractForPayments] =
    useState<Contract | null>(null);

  // Handle contract deletion
  const handleContractDelete = (contract: Contract) => {
    if (!contract.id) return;

    startDeleteTransition(async () => {
      try {
        const res = await deleteContract([contract.id], userId);
        if (res.status) {
          toast.success(t("Contract deleted successfully"));
        } else {
          toast.error(res.message || t("Failed to delete contract"));
        }
      } catch (error) {
        console.error("Error deleting contract:", error);
        toast.error(t("Failed to delete contract"));
      }
    });
  };

  // Confirm document deletion
  const confirmDeleteDocument = (
    contract: Contract,
    document: string,
    index: number
  ) => {
    setDocumentToDelete({ contract, document, index });
    setIsDeleteDocumentDialogOpen(true);
  };

  // Handle document deletion
  const handleDocumentDelete = async () => {
    if (!documentToDelete || !documentToDelete.contract.id) return;

    startDeletingDocumentTransition(async () => {
      try {
        const res = await deleteContractDocument(
          documentToDelete.contract.id,
          documentToDelete.document,
          userId
        );

        if (res.status) {
          toast.success(t("Document deleted successfully"));

          // Close preview if currently viewing the deleted document
          if (
            previewOpen &&
            currentContract?.id === documentToDelete.contract.id &&
            currentFileIndex === documentToDelete.index
          ) {
            setPreviewOpen(false);
          }
        } else {
          toast.error(res.message || t("Failed to delete document"));
        }
      } catch (error) {
        console.error("Error deleting document:", error);
        toast.error(t("Failed to delete document"));
      } finally {
        setIsDeleteDocumentDialogOpen(false);
        setDocumentToDelete(null);
      }
    });
  };

  // Preview document
  const handlePreviewDocument = (
    contract: Contract,
    file: string,
    fileIndex: number
  ) => {
    if (!file) {
      toast.error(t("File preview not available"));
      return;
    }

    setCurrentPreviewFile(file);
    setCurrentFileIndex(fileIndex);
    setCurrentContract(contract);
    setPreviewOpen(true);
  };

  // Navigate to next/previous file in preview
  const navigatePreview = (direction: "next" | "prev") => {
    if (!currentContract || !currentContract.documents) return;

    const files = currentContract.documents as unknown as string[];
    if (files.length === 0) return;

    let newIndex =
      direction === "next"
        ? (currentFileIndex + 1) % files.length
        : (currentFileIndex - 1 + files.length) % files.length;

    setCurrentFileIndex(newIndex);
    setCurrentPreviewFile(files[newIndex]);
  };

  // Get file type icon
  const getFileTypeIcon = (fileType: string, size = 4) => {
    if (!fileType) return <FileText className={`h-${size} w-${size}`} />;

    if (fileType.includes("image")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("pdf")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("spreadsheet") || fileType.includes("excel")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (fileType.includes("zip") || fileType.includes("rar")) {
      return <FileText className={`h-${size} w-${size}`} />;
    } else if (
      fileType.includes("javascript") ||
      fileType.includes("html") ||
      fileType.includes("css") ||
      fileType.includes("json")
    ) {
      return <FileText className={`h-${size} w-${size}`} />;
    }

    return <FileText className={`h-${size} w-${size}`} />;
  };

  // Handle edit contract
  const handleEditContract = (contract: Contract) => {
    setContractToEdit(contract);
    setOpenEditDialog(true);
  };

  // Handle view/manage payments
  const handleManagePayments = (contract: Contract) => {
    setContractForPayments(contract);
    setOpenPaymentsDialog(true);
  };

  // Calculate remaining dues
  const getRemainingDues = (contract: Contract) => {
    return contract.totalDues - (contract.amountRecieved || 0);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">{t("Contracts")}</h3>
        <ContractFormWrapper
          lang={lang}
          showTrigger={false}
          title={t("Add Contract")}
          description={t("Add a new contract")}
          open={openCreateDialog}
          onOpenChange={setOpenCreateDialog}
          userId={userId}
        />
        <Button onClick={() => setOpenCreateDialog(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          {t("Add Contract")}
        </Button>
      </div>

      {contracts.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg">
          <h4 className="text-lg font-medium mb-2">{t("No contracts")}</h4>
          <p className="text-sm text-muted-foreground mb-4">
            {t("No contracts have been added yet")}
          </p>
          <Button onClick={() => setOpenCreateDialog(true)}>
            <Plus className="h-4 w-4 mr-2" />
            {t("Add Contract")}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contracts.map((contract: Contract) => (
            <Card key={contract.id} className="overflow-hidden">
              <CardHeader>
                <CardTitle>
                  {t("Contract for")} {contract.team?.name || t("Team")}
                </CardTitle>
                <CardDescription>
                  {contract.season?.name
                    ? `${t("Season")}: ${contract.season.name}`
                    : t("No season specified")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {contractToEdit?.id === contract.id && (
                  <ContractFormWrapper
                    lang={lang}
                    showTrigger={false}
                    title={t("Edit Contract")}
                    description={t("Update contract details")}
                    record={contract}
                    open={openEditDialog}
                    onOpenChange={setOpenEditDialog}
                    userId={userId}
                  />
                )}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {t("Contract Date")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {t("Total Dues")}
                      </p>
                      <p className="text-sm">
                        {contract.totalDues
                          ? `${contract.totalDues} ${t("KD")}`
                          : t("text-not-available")}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        {t("Amount Received")}
                      </p>
                      <p className="text-sm">
                        {contract.amountRecieved !== undefined
                          ? `${contract.amountRecieved} ${t("KD")}`
                          : t("text-not-available")}
                      </p>
                    </div>
                  </div>

                  {contract.documents && contract.documents.length > 0 && (
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        {t("Documents")}
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {contract.documents.map((doc: string, idx: number) => (
                          <div
                            key={idx}
                            className="relative border rounded-md p-2 group hover:bg-gray-50"
                          >
                            <div
                              className="flex flex-col items-center cursor-pointer"
                              onClick={() =>
                                handlePreviewDocument(contract, doc, idx)
                              }
                            >
                              <FileText className="h-8 w-8 text-blue-500" />
                              <p className="text-xs text-center truncate w-full mt-1">
                                {t("Document")} {idx + 1}
                              </p>
                            </div>
                            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6 text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  confirmDeleteDocument(contract, doc, idx);
                                }}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex justify-between gap-2 border-t pt-3">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditContract(contract)}
                  >
                    {t("Edit")}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleManagePayments(contract)}
                  >
                    <CreditCard className="h-3.5 w-3.5 mr-1" />
                    {t("Payments")}
                  </Button>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleContractDelete(contract)}
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                      {t("Deleting...")}
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      {t("Delete")}
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {/* File Preview Modal */}
      <FilePreviewModal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        currentFile={currentPreviewFile}
        currentIndex={currentFileIndex}
        categoryType={null}
        categoryFiles={
          currentContract?.documents
            ? (currentContract.documents as unknown as string[])
            : []
        }
        onNavigate={navigatePreview}
        getFileTypeIcon={getFileTypeIcon}
        lang={lang}
      />

      {/* Document Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeleteDocumentDialogOpen}
        onOpenChange={setIsDeleteDocumentDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
              {t("Confirm Delete")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("Are you sure you want to delete this document?")}{" "}
              {t("This action cannot be undone.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setIsDeleteDocumentDialogOpen(false);
                setDocumentToDelete(null);
              }}
            >
              {t("Cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDocumentDelete}
              className="bg-destructive text-destructive-foreground"
              disabled={isDeletingDocument}
            >
              {isDeletingDocument ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
                  {t("Deleting...")}
                </>
              ) : (
                t("Delete")
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Contract Payments Dialog */}
      {contractForPayments && (
        <ContractPaymentsWrapper
          lang={lang}
          showTrigger={false}
          title={t("Manage Payments")}
          description={`${t("Manage payments for contract with")} ${
            contractForPayments.team?.name || t("Team")
          }`}
          open={openPaymentsDialog}
          onOpenChange={setOpenPaymentsDialog}
          contract={contractForPayments}
          userId={userId}
        />
      )}
    </div>
  );
}
