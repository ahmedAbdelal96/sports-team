"use client";

import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeSwitcher() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // لمنع ال hydration mismatch
  if (!mounted) return null;

  const toggleTheme = () => {
    const current = resolvedTheme === "dark" ? "light" : "dark";
    setTheme(current);
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      className=" border-none dark:bg-gray-100"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
