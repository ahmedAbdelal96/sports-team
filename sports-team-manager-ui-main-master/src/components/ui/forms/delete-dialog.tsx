"use client";

import { useTranslation } from "@/app/i18n/client";
import { Icons } from "@/components/icons/spinner-icon";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import { TrashIcon } from "@radix-ui/react-icons";
import { type Row } from "@tanstack/react-table";
import * as React from "react";
import { toast } from "react-hot-toast";
import { Button } from "../button";

interface DeleteDialogProps
  extends React.ComponentPropsWithoutRef<typeof Dialog> {
  records: Row<any>["original"][];
  showTrigger?: boolean;
  onSuccess?: () => void;
  lang: string;
  handleOnDelete: (ids: string[]) => Promise<any>;
}

export function DeleteDialog({
  records,
  showTrigger = true,
  onSuccess,
  lang,
  handleOnDelete,
  ...props
}: DeleteDialogProps) {
  const [isDeletePending, startDeleteTransition] = React.useTransition();
  const isDesktop = useMediaQuery("(min-width: 640px)");
  const { t } = useTranslation(lang!, "table");

  function onDelete() {
    startDeleteTransition(async () => {
      const res = await handleOnDelete(records.map((record) => record.id));
      if (!res.status) {
        toast.error(res.message);
        return;
      }

      props.onOpenChange?.(false);
      toast.success(t("table-records-deleted-successfully"));
      onSuccess?.();
    });
  }

  if (isDesktop) {
    return (
      <Dialog {...props}>
        {showTrigger ? (
          <DialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="bg-red-500 text-white hover:bg-red-600"
              disabled={isDeletePending}
            >
              <TrashIcon className="mr-2 size-4" aria-hidden="true" />
              {t("table-delete")} ({records.length})
            </Button>
          </DialogTrigger>
        ) : null}
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("table-are-you-absolutly-sure")}</DialogTitle>
            <DialogDescription>
              {t("table-this-action-cannot-be-undone")}{" "}
              {t("table-this-will-permanently-delete-your")}{" "}
              <span className="font-medium">{records.length}</span>
              {records.length === 1
                ? t("table-record")
                : t("table-records")}{" "}
              {t("table-from-our-servers")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:space-x-0">
            <DialogClose asChild>
              <Button disabled={isDeletePending} variant="outline">
                {t("table-cancel")}
              </Button>
            </DialogClose>
            <Button
              className="bg-red-500 text-white hover:bg-red-600"
              aria-label="Delete selected rows"
              onClick={onDelete}
              disabled={isDeletePending}
            >
              {isDeletePending && (
                <Icons.spinner
                  className="mr-2 size-4 animate-spin"
                  aria-hidden="true"
                />
              )}
              {t("table-delete")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer {...props}>
      {showTrigger ? (
        <DrawerTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="bg-red-500 text-white hover:bg-red-600"
            disabled={isDeletePending}
          >
            <TrashIcon className="mr-2 size-4" aria-hidden="true" />
            {t("table-delete")} ({records.length})
          </Button>
        </DrawerTrigger>
      ) : null}
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{t("table-are-you-absolutly-sure")}</DrawerTitle>
          <DrawerDescription>
            {t("table-this-action-cannot-be-undone")}{" "}
            {t("table-this-will-permanently-delete-your")}{" "}
            <span className="font-medium">{records.length}</span>
            {records.length === 1 ? " task" : " tasks"}{" "}
            {t("table-from-our-servers")}
          </DrawerDescription>
        </DrawerHeader>
        <DrawerFooter className="gap-2 sm:space-x-0">
          <DrawerClose asChild>
            <Button variant="outline" disabled={isDeletePending}>
              {t("table-cancel")}
            </Button>
          </DrawerClose>
          <Button
            aria-label="Delete selected rows"
            className="bg-red-500 text-white hover:bg-red-600"
            onClick={onDelete}
            disabled={isDeletePending}
          >
            {isDeletePending && (
              <Icons.spinner
                className="mr-2 size-4 animate-spin"
                aria-hidden="true"
              />
            )}
            {t("table-delete")}
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
