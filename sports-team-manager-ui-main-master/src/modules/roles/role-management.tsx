"use client";

import { deleteRole } from "@/actions/roles/delete-role";
import { useTranslation } from "@/app/i18n/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PermissionsEnum } from "@/data/permissions.enum";
import { Permission } from "@/types/permissions";
import { Role } from "@/types/role";
import { Shield, Trash2, Users } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import toast from "react-hot-toast";
import { RoleFormWrapper } from "./role-form-wrapper";

export default function RoleManagement({
  roles,
  lang,
}: {
  roles: Role[];
  lang: string;
}) {
  const { t } = useTranslation(lang, "form");
  const [open, onOpenChange] = useState(false);
  return (
    <div className="gap-5">
      <div className="flex items-center justify-between mb-4">
        <RoleFormWrapper
          lang={lang}
          triggerLabel="form-create-role"
          open={open}
          onOpenChange={onOpenChange}
          title={"form-create-role"}
          description={""}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <RoleCard key={role.id} role={role} lang={lang} />
        ))}
      </div>
    </div>
  );
}

function RoleCard({ role, lang }: { role: Role; lang: string }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [open, onOpenChange] = useState(false);
  const [openView, onChangeOpenView] = useState(false);
  const { t } = useTranslation(lang, "common");

  const permissionCounts = useMemo(() => {
    const counts = {
      view: 0,
      manage: 0,
      delete: 0,
      other: 0,
    };

    role.permissions.forEach((permission) => {
      if (permission.name.toLowerCase().startsWith("view")) {
        counts.view++;
      } else if (permission.name.toLowerCase().startsWith("manage")) {
        counts.manage++;
      } else if (permission.name.toLowerCase().startsWith("delete")) {
        counts.delete++;
      } else {
        counts.other++;
      }
    });

    return counts;
  }, [role]);

  return (
    <Card className="border shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between min-h-[250px]">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-lg border `}>
            <Shield className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{role.name}</h3>
            </div>
          </div>

          {!role.permissions.some(
            (permission) =>
              permission.code === PermissionsEnum.owners_permissions,
          ) && (
            <Trash2
              onClick={() => setShowDeleteDialog(true)}
              className="h-4 w-4 text-red-500 hover:cursor-pointer hover:text-red-700 transition-colors duration-200"
            />
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>
            {t("Total")} {role.users.length} {t("Users")}
          </span>
        </div>
        <div className="flex flex-wrap gap-2 my-2">
          {permissionCounts.view > 0 && (
            <Badge
              variant="outline"
              className="bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-400 dark:hover:bg-blue-900"
            >
              {permissionCounts.view} {t("View")}
            </Badge>
          )}
          {permissionCounts.manage > 0 && (
            <Badge
              variant="outline"
              className="bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950 dark:text-green-400 dark:hover:bg-green-900"
            >
              {permissionCounts.manage} {t("Manage")}
            </Badge>
          )}
          {permissionCounts.delete > 0 && (
            <Badge
              variant="outline"
              className="bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-950 dark:text-red-400 dark:hover:bg-red-900"
            >
              {permissionCounts.delete} {t("Delete")}
            </Badge>
          )}
          {permissionCounts.other > 0 && (
            <Badge
              variant="outline"
              className="bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-950 dark:text-purple-400 dark:hover:bg-purple-900"
            >
              {permissionCounts.other} {t("Other")}
            </Badge>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-2 flex-wrap justify-between">
        {!role.permissions.some(
          (permission) =>
            permission.code === PermissionsEnum.owners_permissions,
        ) && (
          <RoleFormWrapper
            lang={lang}
            record={role}
            title={"form-edit-role"}
            triggerLabel="form-edit-role"
            showTrigger={true}
            description={""}
            open={open}
            onOpenChange={onOpenChange}
          />
        )}

        <ViewRoleDialog
          lang={lang}
          open={openView}
          onOpenChange={onChangeOpenView}
          role={role}
        />
      </CardFooter>
      <DeleteRoleDialog
        lang={lang}
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        role={role}
      />
    </Card>
  );
}

export function DeleteRoleDialog({
  lang,
  open,
  onOpenChange,
  role,
}: {
  lang: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role;
}) {
  const { t } = useTranslation(lang, "form");
  const [isDeleting, startDeleteingTransition] = useTransition();

  const handleDelete = (role: Role) => {
    startDeleteingTransition(async () => {
      const res = await deleteRole([role.id]);
      if (!res.status) {
        toast.error(t(res.message));
        return;
      }
      onOpenChange(false);
      toast.success(t("form-success"));
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        dir={lang === "ar" ? "rtl" : "ltr"}
      >
        <DialogHeader>
          <DialogTitle>{t("Delete Role")}</DialogTitle>
          <DialogDescription>
            {t("Are you sure you want to delete the role")}{" "}
            <span className="font-semibold">&quot;{role.name}&quot;</span>?
            {role.users.length > 0 && (
              <span className="font-medium text-destructive">
                {" "}
                {t("This role has")} {role.users.length}{" "}
                {t("users assigned to it.")}
              </span>
            )}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-end">
          <Button
            type="button"
            variant="outline"
            disabled={isDeleting}
            onClick={() => onOpenChange(false)}
          >
            {t("form-cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            className="bg-red-500 text-white hover:bg-red-600"
            disabled={isDeleting}
            onClick={() => {
              handleDelete(role);
            }}
          >
            {t("Delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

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

export function ViewRoleDialog({
  lang,
  open,
  onOpenChange,
  role,
}: {
  lang: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role: Role;
}) {
  const { t } = useTranslation(lang, "form");
  const permissionCategories = useMemo(
    () => getPermissionsByCategory(role.permissions),
    [role],
  );

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => onOpenChange(true)}>
        {t("View Details")}
      </Button>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="max-w-4xl max-h-[85vh]"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <DialogHeader>
            <DialogTitle>
              {t("Role Details")}: {role.name}
            </DialogTitle>
            <DialogDescription>
              {t("View all permissions assigned to this role.")}
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2 text-muted-foreground mb-4">
            <Users className="h-4 w-4" />
            <span>
              {t("This role has")} {role.users.length} {t("assigned users")}
            </span>
          </div>
          <ScrollArea className="h-full max-h-[50vh] rounded-md border">
            <div className="p-4">
              <h3 className="text-lg font-medium mb-4">{t("Permissions")}</h3>
              {permissionCategories.map(
                ({ category, permissions: categoryPermissions }) => (
                  <div key={category} className="mb-6">
                    <h4 className="text-md font-medium mb-2">{t(category)}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categoryPermissions.map((permission) => (
                        <div
                          key={permission.id}
                          className="flex items-center p-2 rounded-md border"
                        >
                          <div className="ml-3">
                            <p className="text-sm font-medium">
                              {t(permission.name)}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {(permission as any).description
                                ? t((permission as any).description)
                                : t("No description")}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ),
              )}
            </div>
          </ScrollArea>
          <DialogFooter className="sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {t("Close")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
