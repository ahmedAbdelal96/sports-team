"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function YearMonthPicker() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get the current year and month as defaults
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth();

  // Get year and month from query params, or use defaults
  const [selectedYear, setSelectedYear] = React.useState<string | undefined>(
    searchParams.get("year") || currentYear.toString()
  );
  const [selectedMonth, setSelectedMonth] = React.useState<string | undefined>(
    searchParams.get("month") || currentMonth.toString()
  );

  // Update the query parameters when year or month changes
  React.useEffect(() => {
    const newSearchParams = new URLSearchParams(searchParams);

    if (selectedYear) {
      newSearchParams.set("year", selectedYear);
    } else {
      newSearchParams.set("year", currentYear.toString());
    }

    if (selectedMonth) {
      newSearchParams.set("month", selectedMonth);
    } else {
      newSearchParams.set("month", currentMonth.toString());
    }

    router.replace(`${pathname}?${newSearchParams.toString()}`, {
      scroll: false,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedYear, selectedMonth]);

  return (
    <Popover>
      <PopoverTrigger asChild className="ml-auto">
        <Button
          variant="outline"
          className="w-[240px] justify-start text-left font-normal"
        >
          <CalendarDaysIcon className="mr-1 h-4 w-4 -translate-x-1" />
          {selectedYear && selectedMonth
            ? `Year: ${selectedYear}, Month: ${
                parseInt(selectedMonth) // Display month as 1-based index
              }`
            : "Pick a date"}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex flex-col space-y-2 p-2 w-full"
      >
        {/* Year Picker */}
        <Select
          onValueChange={(value) => setSelectedYear(value)}
          value={selectedYear}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Year" />
          </SelectTrigger>
          <SelectContent position="popper">
            {[
              currentYear - 2,
              currentYear - 1,
              currentYear,
              currentYear + 1,
            ].map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Month Picker */}
        <Select
          onValueChange={(value) => setSelectedMonth(value)}
          value={selectedMonth}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select Month" />
          </SelectTrigger>
          <SelectContent position="popper">
            {[
              "January",
              "February",
              "March",
              "April",
              "May",
              "June",
              "July",
              "August",
              "September",
              "October",
              "November",
              "December",
            ].map((month, index) => (
              <SelectItem key={index} value={(index + 1).toString()}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PopoverContent>
    </Popover>
  );
}

function CalendarDaysIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </svg>
  );
}
