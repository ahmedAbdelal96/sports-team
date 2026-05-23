"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/class-names";
import { exportToCSV } from "@/utils/export-to-csv";
import { PiArrowLineUpBold } from "react-icons/pi";
import { useTranslation } from "../../app/i18n/client";

type ExportButtonProps = {
  data: unknown[];
  header: string;
  fileName: string;
  className?: string;
  lang: string;
};

export default function ExportButton({
  data,
  header,
  fileName,
  className,
  lang,
}: ExportButtonProps) {
  const { t } = useTranslation(lang!, "common");
  return (
    <Button
      variant="outline"
      onClick={() => exportToCSV(data, header, fileName)}
      className={cn("w-full @lg:w-auto", className)}
    >
      <PiArrowLineUpBold className="me-1.5 h-[17px] w-[17px]" />
      {t("text-export")}
    </Button>
  );
}
