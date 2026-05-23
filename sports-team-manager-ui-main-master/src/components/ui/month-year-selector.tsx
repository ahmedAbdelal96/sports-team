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
  onSelect: (month: number, year: number) => void;
  lang: string;
  className?: string;
  defaultMonth?: number;
  defaultYear?: number;
}

export default function MonthYearSelector({
  onSelect,
  lang,
  className,
  defaultMonth,
  defaultYear,
}: MonthYearSelectorProps) {
  const { t } = useTranslation(lang, "common");
  const currentDate = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(
    defaultMonth || currentDate.getMonth() + 1
  );
  const [selectedYear, setSelectedYear] = useState<number>(
    defaultYear || currentDate.getFullYear()
  );

  // Generate last 5 years for the dropdown
  const years = Array.from(
    { length: 5 },
    (_, i) => currentDate.getFullYear() - i
  );

  // Month names
  const months = [
    { value: 1, label: t("January") },
    { value: 2, label: t("February") },
    { value: 3, label: t("March") },
    { value: 4, label: t("April") },
    { value: 5, label: t("May") },
    { value: 6, label: t("June") },
    { value: 7, label: t("July") },
    { value: 8, label: t("August") },
    { value: 9, label: t("September") },
    { value: 10, label: t("October") },
    { value: 11, label: t("November") },
    { value: 12, label: t("December") },
  ];

  useEffect(() => {
    // Call the onSelect callback when component mounts or when selection changes
    onSelect(selectedMonth, selectedYear);
  }, [selectedMonth, selectedYear, onSelect]);

  return (
    <div className={`flex gap-2 ${className}`}>
      <Select
        value={selectedMonth.toString()}
        onValueChange={(value) => setSelectedMonth(Number.parseInt(value))}
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder={t("Month")} />
        </SelectTrigger>
        <SelectContent>
          {months.map((month) => (
            <SelectItem key={month.value} value={month.value.toString()}>
              {month.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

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
