"use client";

import { deleteContractPayment } from "@/actions/contracts-payments/delete-payment";
import { deleteContractPaymentDocument } from "@/actions/contracts-payments/delete-payment-document";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Contract } from "@/types/contract";
import { ContractPayment } from "@/types/contract-payment";
import { formatDate } from "@/utils/format-date";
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
import { FilePreviewModal } from "../../user-profile/details/files/file-preview-modal";
import { PaymentFormWrapper } from "./payment-form-wrapper";

interface ContractPaymentsWrapperProps {
  contract: Contract;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId: string;
  lang?: string;
  showTrigger?: boolean;
  title?: string;
  description?: string;
  triggerLabel?: string;
}

export function ContractPaymentsWrapper({
  contract,
  open,
  onOpenChange,
  userId,
  lang = "en",
  showTrigger = true,
  title,
  description,
  triggerLabel,
}: ContractPaymentsWrapperProps) {
  const { t } = useTranslation(lang, "form");
  const [isDeleting, startDeleteTransition] = useTransition();
  const [isDeletingDocument, startDeletingDocumentTransition] = useTransition();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [currentPreviewFile, setCurrentPreviewFile] = useState<string | null>(
    null
  );
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [currentPayment, setCurrentPayment] = useState<ContractPayment | null>(
    null
  );
  const [isDeleteDocumentDialogOpen, setIsDeleteDocumentDialogOpen] =
    useState(false);
  const [documentToDelete, setDocumentToDelete] = useState<{
    payment: ContractPayment;
    document: string;
    index: number;
  } | null>(null);
  const [openCreateDialog, setOpenCreateDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [paymentToEdit, setPaymentToEdit] = useState<
    ContractPayment | undefined
  >(undefined);
  const [isDeletePaymentDialogOpen, setIsDeletePaymentDialogOpen] =
    useState(false);
  const [paymentToDelete, setPaymentToDelete] =
    useState<ContractPayment | null>(null);

  // Handle payment deletion
  const confirmDeletePayment = (payment: ContractPayment) => {
    setPaymentToDelete(payment);
    setIsDeletePaymentDialogOpen(true);
  };

  const handlePaymentDelete = async () => {
    if (!paymentToDelete || !paymentToDelete.id) return;

    startDeleteTransition(async () => {
      try {
        const res = await deleteContractPayment([paymentToDelete.id], userId);
        if (res.status) {
          toast.success(t("Payment deleted successfully"));
          // Force refresh by closing and reopening
          onOpenChange(false);
        } else {
          toast.error(res.message || t("Failed to delete payment"));
        }
      } catch (error) {
        console.error("Error deleting payment:", error);
        toast.error(t("Failed to delete payment"));
      } finally {
        setIsDeletePaymentDialogOpen(false);
        setPaymentToDelete(null);
      }
    });
  };

  // Confirm document deletion
  const confirmDeleteDocument = (
    payment: ContractPayment,
    document: string,
    index: number
  ) => {
    setDocumentToDelete({ payment, document, index });
    setIsDeleteDocumentDialogOpen(true);
  };

  // Handle document deletion
  const handleDocumentDelete = async () => {
    if (!documentToDelete || !documentToDelete.payment.id) return;

    startDeletingDocumentTransition(async () => {
      try {
        const res = await deleteContractPaymentDocument(
          documentToDelete.payment.id,
          documentToDelete.document,
          userId
        );

        if (res.status) {
          toast.success(t("Document deleted successfully"));

          // Close preview if currently viewing the deleted document
          if (
            previewOpen &&
            currentPayment?.id === documentToDelete.payment.id &&
            currentFileIndex === documentToDelete.index
          ) {
            setPreviewOpen(false);
          }

          // Force refresh by closing and reopening
          onOpenChange(false);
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
    payment: ContractPayment,
    file: string,
    fileIndex: number
  ) => {
    if (!file) {
      toast.error(t("File preview not available"));
      return;
    }

    setCurrentPreviewFile(file);
    setCurrentFileIndex(fileIndex);
    setCurrentPayment(payment);
    setPreviewOpen(true);
  };

  // Navigate to next/previous file in preview
  const navigatePreview = (direction: "next" | "prev") => {
    if (!currentPayment || !currentPayment.documents) return;

    const files = currentPayment.documents as unknown as string[];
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

  // Handle edit payment
  const handleEditPayment = (payment: ContractPayment) => {
    setPaymentToEdit(payment);
    setOpenEditDialog(true);
  };

  // Calculate total amount received
  const calculateTotalReceived = () => {
    if (!contract.contractPayments) return 0;
    return contract.contractPayments.reduce(
      (sum, payment) => sum + (payment.amount || 0),
      0
    );
  };

  // Calculate remaining amount
  const calculateRemainingAmount = () => {
    return contract.totalDues - calculateTotalReceived();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              {title || t("Contract Payments")}
            </DialogTitle>
            <DialogDescription>
              {description ||
                t("Manage payments for contract with") +
                  " " +
                  (contract.team?.name || t("Team"))}
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 rounded-md mb-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {t("Total Contract Amount")}
              </p>
              <p className="text-lg font-semibold">
                {contract.totalDues} {t("KD")}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {t("Amount Received")}
              </p>
              <p className="text-lg font-semibold text-green-600">
                {calculateTotalReceived()} {t("KD")}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {t("Remaining Amount")}
              </p>
              <p className="text-lg font-semibold text-amber-600">
                {calculateRemainingAmount()} {t("KD")}
              </p>
            </div>
          </div>

          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium">{t("Payments")}</h3>
            <PaymentFormWrapper
              lang={lang}
              showTrigger={false}
              title={t("Add Payment")}
              description={t("Add a new payment to this contract")}
              open={openCreateDialog}
              onOpenChange={setOpenCreateDialog}
              userId={userId}
              contractId={contract.id}
            />
            <Button onClick={() => setOpenCreateDialog(true)} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              {t("Add Payment")}
            </Button>
          </div>

          {!contract.contractPayments ||
          contract.contractPayments.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg">
              <h4 className="text-lg font-medium mb-2">{t("No payments")}</h4>
              <p className="text-sm text-muted-foreground mb-4">
                {t("No payments have been recorded for this contract yet")}
              </p>
              <Button onClick={() => setOpenCreateDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                {t("Add Payment")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {contract.contractPayments.map((payment: ContractPayment) => (
                <div
                  key={payment.id}
                  className="border rounded-md overflow-hidden"
                >
                  <div className="p-4 bg-white">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">
                        {t("Payment")}: {payment.amount} {t("KD")}
                      </h4>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditPayment(payment)}
                        >
                          {t("Edit")}
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => confirmDeletePayment(payment)}
                        >
                          <Trash2 className="h-3.5 w-3.5 mr-1" />
                          {t("Delete")}
                        </Button>
                      </div>
                    </div>

                    {paymentToEdit?.id === payment.id && (
                      <PaymentFormWrapper
                        lang={lang}
                        contractId={contract.id}
                        record={payment}
                        showTrigger={false}
                        title={t("Edit Payment")}
                        description={t("Update payment details")}
                        open={openEditDialog}
                        onOpenChange={setOpenEditDialog}
                        userId={userId}
                      />
                    )}

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {t("Payment Date")}
                        </p>
                        <p className="text-sm">
                          {payment.paymentDate
                            ? formatDate(
                                payment.paymentDate,
                                "DD MMM, YYYY",
                                lang
                              )
                            : t("text-not-available")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {t("Date of Receipt")}
                        </p>
                        <p className="text-sm">
                          {payment.dateOfReceipt
                            ? formatDate(
                                payment.dateOfReceipt,
                                "DD MMM, YYYY",
                                lang
                              )
                            : t("text-not-available")}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">
                          {t("Description")}
                        </p>
                        <p className="text-sm">{payment.description}</p>
                      </div>
                    </div>

                    {payment.documents && payment.documents.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-2">
                          {t("Documents")}
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          {payment.documents.map((doc: string, idx: number) => (
                            <div
                              key={idx}
                              className="relative border rounded-md p-2 group hover:bg-gray-50"
                            >
                              <div
                                className="flex flex-col items-center cursor-pointer"
                                onClick={() =>
                                  handlePreviewDocument(payment, doc, idx)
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
                                    confirmDeleteDocument(payment, doc, idx);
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
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* File Preview Modal */}
      <FilePreviewModal
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        currentFile={currentPreviewFile}
        currentIndex={currentFileIndex}
        categoryType={null}
        categoryFiles={
          currentPayment?.documents
            ? (currentPayment.documents as unknown as string[])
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

      {/* Payment Delete Confirmation Dialog */}
      <AlertDialog
        open={isDeletePaymentDialogOpen}
        onOpenChange={setIsDeletePaymentDialogOpen}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
              {t("Confirm Delete")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("Are you sure you want to delete this payment?")}{" "}
              {t("This action cannot be undone.")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setIsDeletePaymentDialogOpen(false);
                setPaymentToDelete(null);
              }}
            >
              {t("Cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handlePaymentDelete}
              className="bg-destructive text-destructive-foreground"
              disabled={isDeleting}
            >
              {isDeleting ? (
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
    </>
  );
}
