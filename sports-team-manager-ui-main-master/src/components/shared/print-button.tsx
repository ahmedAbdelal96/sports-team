"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/utils/class-names";
import { PiPrinterBold } from "react-icons/pi";

export default function PrintButton({ className, ...props }: any) {
  return (
    <Button
      variant="outline"
      className={cn("w-full @lg:w-auto", className)}
      {...props}
    >
      <PiPrinterBold className="me-1.5 h-[17px] w-[17px]" />
      Print
    </Button>
  );
}
