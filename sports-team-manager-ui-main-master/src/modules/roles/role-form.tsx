"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { HelpCircle } from "lucide-react";
import * as React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { createRole } from "@/actions/roles/create-role";
import { updateRole } from "@/actions/roles/update-role";
import { useTranslation } from "@/app/i18n/client";
import SubmitButton from "@/components/shared/submit-button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Permission } from "@/types/permissions";
import { Role } from "@/types/role";
import { RoleFormInput, RoleFormSchema } from "@/utils/validators/roles.schema";
import { useMemo, useTransition } from "react";
import toast from "react-hot-toast";

// Group permissions by category - extract from permission name if category is empty
const getPermissionsByCategory = (permissions: Permission[]) => {
  const categories: Record<string, Permission[]> = {};

  permissions.forEach((permission: any) => {
    // If category is empty, extract from permission name (last word)
    // e.g., "Create Injuries" → "Injuries", "View Penalties" → "Penalties"
    let category = permission.category?.trim();
    if (!category) {
      // Extract the last word from the permission name
      const words = (permission.name || "").split(/[\s-]+/);
      category = words[words.length - 1] || "Other";
    }

    if (!categories[category]) {
      categories[category] = [];
    }
    categories[category].push(permission);
  });

  return Object.entries(categories)
    .sort(([a], [b]) => a.localeCompare(b)) // Sort categories alphabetically
    .map(([category, perms]) => ({
      category,
      permissions: perms,
    }));
};

export function RoleForm({
  record,
  lang,
  permissions = [],
  onOpenChange,
  open,
}: {
  record?: Role;
  permissions?: Permission[];
  lang: string;
  onOpenChange: (open: boolean) => void;
  open?: boolean;
}) {
  const permissionCategories = React.useMemo(
    () => getPermissionsByCategory(permissions || []),
    [permissions],
  );
  const { t } = useTranslation(lang, "form");
  const [isSubmitting, startSubmitTransition] = useTransition();
  const router = useRouter();

  const defaultValues = useMemo<RoleFormInput>(() => {
    return {
      name: "",
      arabicName: "",
      permissionsIds: [],
      ...(record
        ? {
            ...record,
            permissionsIds: record.permissions.map((p) => p.id),
          }
        : {}),
    };
  }, [record]);

  const form = useForm({
    resolver: zodResolver(RoleFormSchema),
    defaultValues,
  });

  const { setValue, watch } = form;
  const selectedPermissions = watch("permissionsIds");

  const togglePermission = (permissionId: string) => {
    const current = [...selectedPermissions];

    if (current.includes(permissionId)) {
      setValue(
        "permissionsIds",
        current.filter((id) => id !== permissionId),
        { shouldValidate: true },
      );
    } else {
      setValue("permissionsIds", [...current, permissionId], {
        shouldValidate: true,
      });
    }
  };

  const toggleCategory = (category: string) => {
    const categoryPermissions = (permissions || [])
      .filter((p) => p.category === category)
      .map((p) => p.id);

    const allSelected = categoryPermissions.every((id) =>
      selectedPermissions.includes(id),
    );

    if (allSelected) {
      // Remove all permissions in this category
      setValue(
        "permissionsIds",
        selectedPermissions.filter((id) => !categoryPermissions.includes(id)),
        { shouldValidate: true },
      );
    } else {
      // Add all permissions in this category
      const newPermissions = [...selectedPermissions];
      categoryPermissions.forEach((id) => {
        if (!newPermissions.includes(id)) {
          newPermissions.push(id);
        }
      });
      setValue("permissionsIds", newPermissions, { shouldValidate: true });
    }
  };

  const isCategorySelected = (category: string) => {
    const categoryPermissions = (permissions || [])
      .filter((p) => p.category === category)
      .map((p) => p.id);

    return (
      categoryPermissions.length > 0 &&
      categoryPermissions.every((id) => selectedPermissions.includes(id))
    );
  };

  const isCategoryIndeterminate = (category: string) => {
    const categoryPermissions = (permissions || [])
      .filter((p) => p.category === category)
      .map((p) => p.id);

    const selectedCount = categoryPermissions.filter((id) =>
      selectedPermissions.includes(id),
    ).length;

    return selectedCount > 0 && selectedCount < categoryPermissions.length;
  };

  function onSubmit(data: RoleFormInput) {
    startSubmitTransition(async () => {
      let res;
      if (record) {
        res = await updateRole(record.id, data);
      } else {
        res = await createRole(data);
      }

      if (!res.status) {
        if (res.fieldErrors) {
          Object.entries(res.fieldErrors).forEach(([field, message]) => {
            form.setError(field as keyof RoleFormInput, {
              message: message as string,
            });
          });
        }
        toast.error(res.message);
        return;
      }
      form.reset();
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  }

  // Reset form when dialog closes
  React.useEffect(() => {
    if (open === false) {
      form.reset();
    }
  }, [open, form]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("Role Name")}</FormLabel>
              <FormControl>
                <Input placeholder={t("Enter role name")} {...field} />
              </FormControl>
              <FormMessage t={t} className="text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="arabicName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("Arabic Role Name")}</FormLabel>
              <FormControl>
                <Input placeholder={t("Enter arabic role name")} {...field} />
              </FormControl>
              <FormMessage t={t} className="text-red-500" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="permissionsIds"
          render={() => (
            <FormItem>
              <FormLabel>{t("Role Access")}</FormLabel>
              <FormControl>
                <ScrollArea
                  className="h-[400px] rounded-md border"
                  dir={lang === "ar" ? "rtl" : "ltr"}
                >
                  {permissionCategories.length === 0 ? (
                    <div className="p-4 text-center text-muted-foreground">
                      {t("No permissions available")}
                    </div>
                  ) : (
                    <Accordion type="multiple" className="w-full">
                      {permissionCategories.map(
                        ({ category, permissions: categoryPermissions }) => (
                          <AccordionItem key={category} value={category}>
                            <div className="flex items-center justify-start px-4 gap-4">
                              <Checkbox
                                id={`category-${category}`}
                                checked={isCategorySelected(category)}
                                data-state={
                                  isCategoryIndeterminate(category)
                                    ? "indeterminate"
                                    : undefined
                                }
                                onCheckedChange={() => toggleCategory(category)}
                                className="data-[state=indeterminate]:bg-primary data-[state=indeterminate]:opacity-70"
                              />

                              <AccordionTrigger className="flex-1 text-right justify-end hover:no-underline">
                                <span className="text-base font-medium">
                                  {t(category)}
                                </span>
                              </AccordionTrigger>
                            </div>
                            <AccordionContent className="px-4 pt-1 pb-3">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {categoryPermissions.map((permission) => (
                                  <div
                                    key={permission.id}
                                    className="flex items-center gap-2"
                                  >
                                    <Checkbox
                                      id={permission.id}
                                      checked={selectedPermissions.includes(
                                        permission.id,
                                      )}
                                      onCheckedChange={() =>
                                        togglePermission(permission.id)
                                      }
                                    />
                                    <label
                                      htmlFor={permission.id}
                                      className="text-sm font-normal cursor-pointer"
                                    >
                                      {t(permission.name)}
                                    </label>

                                    {permission.tooltip && (
                                      <TooltipProvider>
                                        <Tooltip>
                                          <TooltipTrigger asChild>
                                            <HelpCircle className="h-4 w-4 text-muted-foreground" />
                                          </TooltipTrigger>
                                          <TooltipContent>
                                            <p>{t(permission.tooltip)}</p>
                                          </TooltipContent>
                                        </Tooltip>
                                      </TooltipProvider>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ),
                      )}
                    </Accordion>
                  )}
                </ScrollArea>
              </FormControl>
              <FormMessage t={t} className="text-red-500" />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-2 col-span-full">
          <SubmitButton isSubmitting={isSubmitting} lang={lang} />
        </div>
      </form>
    </Form>
  );
}
