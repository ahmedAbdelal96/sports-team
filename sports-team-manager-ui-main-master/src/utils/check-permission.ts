import { PermissionsEnum } from "@/data/permissions.enum";

/**
 * Checks if a user has a specific permission
 * @param permissions Array of user permissions
 * @param permission The permission to check for
 * @returns boolean
 */
export function checkPermission(
  permissions: string[] | undefined,
  permission: PermissionsEnum
): boolean {
  if (!permissions) return false;

  return (
    permissions.includes(permission) ||
    permissions.includes(PermissionsEnum.owners_permissions)
  );
}
