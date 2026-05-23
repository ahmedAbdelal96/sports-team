import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/utils/class-names";
import React from "react";

interface ReusableDialogProps
  extends React.ComponentPropsWithoutRef<typeof Dialog> {
  title: string;
  description?: string;
  triggerLabel: string;
  lang: string;
  showTrigger?: boolean;
  children: React.ReactNode;
  contentClassName?: string;
}

export function DynamicDialog({
  title,
  description,
  triggerLabel,
  lang,
  showTrigger = true,
  children,
  contentClassName,
  ...props
}: ReusableDialogProps) {
  const { t } = useTranslation(lang, "form");

  return (
    <Dialog {...props}>
      {showTrigger ? (
        <DialogTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="bg-primary text-white dark:text-black hover:cursor-pointer"
          >
            {t(triggerLabel)}
          </Button>
        </DialogTrigger>
      ) : null}
      <DialogContent
        className={cn(
          "max-h-[90vh] overflow-y-auto no-scrollbar md:max-w-3xl",
          contentClassName
        )}
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle>{t(title)}</DialogTitle>{" "}
          {description && (
            <DialogDescription>{t(description)}</DialogDescription>
          )}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

{
  /* <DialogFooter className="gap-2 pt-2 sm:space-x-0">
          <DialogClose asChild>
            <Button type="button" variant="outline">
              {t("form-cancel")}
            </Button>
          </DialogClose>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && (
              <ReloadIcon
                className="mr-2 size-4 animate-spin"
                aria-hidden="true"
              />
            )}
            {t("form-submit")}
          </Button>
        </DialogFooter> */
}
