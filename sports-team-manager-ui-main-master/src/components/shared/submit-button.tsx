"use client";

import { useTranslation } from "@/app/i18n/client";
import { cn } from "@/utils/class-names";
import { ReloadIcon } from "@radix-ui/react-icons";
import { Button } from "../ui/button";

export default function SubmitButton({
  isSubmitting,
  lang,
  className,
  ...props
}: {
  isSubmitting: boolean;
  lang: string;
  className?: string;
}) {
  const { t } = useTranslation(lang, "form");
  return (
    <Button
      type="submit"
      className={cn("flex items-center", className)}
      disabled={isSubmitting}
      {...props}
    >
      {isSubmitting && <ReloadIcon className="mx-2 animate-spin" />}
      {t("form-submit")}
    </Button>
  );
}
