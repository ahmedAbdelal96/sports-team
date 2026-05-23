"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/utils/class-names";
import { Menu } from "lucide-react";
import { type ReactNode, useState } from "react";

interface HamburgerButtonProps {
  view: ReactNode;
  className?: string;
}

export function HamburgerButton({ view, className }: HamburgerButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "me-3 flex h-9 w-9 items-center justify-center rounded-full p-0 text-gray-600 outline-none focus-visible:ring-0 xl:hidden",
            className
          )}
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0">
        {view}
      </SheetContent>
    </Sheet>
  );
}
