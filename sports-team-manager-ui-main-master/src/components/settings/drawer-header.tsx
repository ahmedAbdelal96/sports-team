"use client";

import { cn } from "@/utils/class-names";
import { PiXBold } from "react-icons/pi";
import { Button } from "../ui/button";

export default function DrawerHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex items-center justify-between border-b border-muted px-5 py-3.5">
      <h5 className={cn("font-semibold")}>Settings</h5>
      <Button onClick={onClose} className={cn("h-7 w-7")}>
        <PiXBold className="h-[18px] w-[18px]" />
      </Button>
    </div>
  );
}
