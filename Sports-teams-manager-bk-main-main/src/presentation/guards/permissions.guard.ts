import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { CurrentUser } from 'src/types/current-user.interface';
import { IS_PUBLIC_KEY } from '../decorators/is-public.decorator';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    const requiredPermissions = this.reflector.get<PermissionsEnum[]>(
      'permissions',
      context.getHandler(),
    );

    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user;

    const userPermissions = await this.userRepo.findPermissions(user.id);

    (request.user as CurrentUser).permissions = userPermissions;

    if (
      !requiredPermissions ||
      userPermissions.includes(PermissionsEnum.owners_permissions)
    ) {
      return true;
    }

    const hasPermission = requiredPermissions.some((requiredPermission) =>
      userPermissions.includes(requiredPermission),
    );

    if (!hasPermission) {
      throw new ForbiddenException(
        'You do not have permission to access this resource',
      );
    }

    return true;
  }
}
