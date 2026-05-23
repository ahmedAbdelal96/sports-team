import { PermissionsEnum } from 'src/enums/permissions.enum';
import { CurrentUser } from 'src/types/current-user.interface';

export function hasRequiredPermissions(
  teamId: string,
  currentUser: CurrentUser,
) {
  return (
    currentUser.teamsIds.includes(teamId) ||
    currentUser.permissions.includes(PermissionsEnum.owners_permissions)
  );
}
