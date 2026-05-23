// components/layouts/hamburger-button.tsx
"use client";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Menu } from "lucide-react";

export default function HamburgerButton({ view }: { view: React.ReactNode }) {
  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden hover:cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </DrawerTrigger>
      <DrawerTitle></DrawerTitle>
      <DrawerContent className="p-0 w-[350px] max-w-[80%] h-full border-none bg-white dark:bg-gray-100">
        {view}
        <DrawerClose className="absolute top-4 right-4 text-sm text-gray-500 hover:text-gray-700">
          ✕
        </DrawerClose>
      </DrawerContent>
    </Drawer>
  );
}
