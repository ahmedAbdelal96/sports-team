"use client";
import { useTranslation } from "@/app/i18n/client";
import { Alert, AlertDescription } from "../ui/alert";

export default function ErrorAlert({
  lang,
  message,
}: {
  lang: string;
  message: string;
}) {
  const { t } = useTranslation(lang, "form");
  return (
    <Alert className="bg-red-100 font-bold" variant="destructive">
      <AlertDescription>{t(message)}</AlertDescription>
    </Alert>
  );
}
