import { Injectable } from '@nestjs/common';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { CurrentUser } from 'src/types/current-user.interface';

@Injectable()
export class SharedAccessPolicyService {
  resolveDataAccessScope(currentUser: CurrentUser): {
    teamsIds: string[];
  } {
    if (currentUser.permissions.includes(PermissionsEnum.owners_permissions))
      return {
        teamsIds: [],
      };
    return {
      teamsIds: currentUser.teamsIds,
    };
  }
}
