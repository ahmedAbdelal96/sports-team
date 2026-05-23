"use client";

import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTranslation } from "@/app/i18n/client";

interface MonthYearSelectorProps {
  onSelect: (year: number) => void;
  lang: string;
  className?: string;
  defaultYear?: number;
}

export default function YearSelector({
  onSelect,
  lang,
  className,
  defaultYear,
}: MonthYearSelectorProps) {
  const { t } = useTranslation(lang, "common");
  const currentDate = new Date();

  const [selectedYear, setSelectedYear] = useState<number>(
    defaultYear || currentDate.getFullYear()
  );

  // Generate last 5 years for the dropdown
  const years = Array.from(
    { length: 5 },
    (_, i) => currentDate.getFullYear() - i
  );

  useEffect(() => {
    // Call the onSelect callback when component mounts or when selection changes
    onSelect(selectedYear);
  }, [selectedYear, onSelect]);

  return (
    <div className={`flex gap-2 ${className}`}>
      <Select
        value={selectedYear.toString()}
        onValueChange={(value) => setSelectedYear(Number.parseInt(value))}
      >
        <SelectTrigger className="w-[100px]">
          <SelectValue placeholder={t("Year")} />
        </SelectTrigger>
        <SelectContent>
          {years.map((year) => (
            <SelectItem key={year} value={year.toString()}>
              {year}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
