"use client";

import { useTranslation } from "@/app/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/utils/class-names";
import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { Path, useFormContext } from "react-hook-form";

type Option = {
  label: string;
  value: string;
};

type ComboboxProps<T extends Record<string, any>> = {
  label: string;
  lang: string;
  fieldName: Path<T>;
  options: Option[];
  placeholder?: string;
  required?: boolean;
};

export function FormCombobox<T extends Record<string, any>>({
  label,
  fieldName,
  options,
  placeholder = "Select an option",
  lang,
  required,
}: ComboboxProps<T>) {
  const { control } = useFormContext<T>();
  const [open, setOpen] = useState(false);
  const { t } = useTranslation(lang, "form");
  return (
    <FormField
      control={control}
      name={fieldName}
      render={({ field }) => {
        const selected = options.find((opt) => opt.value === field.value);
        return (
          <FormItem>
            <FormLabel>
              {t(label)} {required && <span className="text-red-500">*</span>}
            </FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className={cn(
                      "w-full justify-between",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {selected ? t(selected.label) : t(placeholder)}
                    <ChevronsUpDown className="mx-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent
                className="w-full p-0 max-h-48 overflow-y-auto "
                dir={lang === "ar" ? "rtl" : "ltr"}
              >
                <Command>
                  <CommandInput placeholder={t("Search...")} />
                  <CommandEmpty>{t("No option found.")}</CommandEmpty>
                  <CommandGroup className="">
                    {options.map((option) => (
                      <CommandItem
                        key={option.value + option.label}
                        value={option.label}
                        className="cursor-pointer select-none py-2 px-4 hover:bg-gray-100"
                        onSelect={() => {
                          field.onChange(option.value);
                          setOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            "mx-2 h-4 w-4",
                            option.value === field.value
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {t(option.label)}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
            <FormMessage t={t} className="text-red-500" />
          </FormItem>
        );
      }}
    />
  );
}
