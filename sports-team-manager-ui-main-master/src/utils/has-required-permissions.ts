import { PermissionsEnum } from "@/data/permissions.enum";

// Add permission check function
export const hasRequiredPermissions = (
  userPermissions: string[] | null | undefined,
  requiredPermissions?: string[],
): boolean => {
  if (!requiredPermissions || requiredPermissions.length === 0) return true;

  if (!Array.isArray(userPermissions) || userPermissions.length === 0) {
    return false;
  }

  // Check if user has Owner permission
  if (userPermissions.includes(PermissionsEnum.owners_permissions)) return true;

  // Check if user has any of the required permissions
  return requiredPermissions.some((permission) =>
    userPermissions.includes(permission),
  );
};
