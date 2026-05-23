import { PermissionsEnum } from "@/data/permissions.enum";

/**
 * Check if user has Super Admin permissions
 * @param permissions Array of user permissions
 * @returns boolean indicating if user is Super Admin
 */
export function checkSuperAdmin(permissions: string[] | undefined): boolean {
  if (!permissions || permissions.length === 0) {
    return false;
  }

  return permissions.includes(PermissionsEnum.owners_permissions);
}

/**
 * Get notification target options based on user permissions
 * @param permissions Array of user permissions
 * @returns Array of available target types
 */
export function getNotificationTargetOptions(
  permissions: string[] | undefined
) {
  const baseOptions = [
    { value: "user", label: "Specific User" },
    { value: "team", label: "Specific Team" },
  ];

  if (checkSuperAdmin(permissions)) {
    return [
      ...baseOptions,
      { value: "club", label: "Specific Club" },
      { value: "sport", label: "Specific Sport" },
      { value: "all", label: "Everyone" },
    ];
  }

  return baseOptions;
}
