// src/presentation/interceptors/access-scope.interceptor.ts
import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { REQUEST_CONTEXT_KEYS } from 'src/enums/request-context.keys';
import { SharedAccessPolicyService } from 'src/shared/shared-access-policy';

@Injectable()
export class AccessScopeInterceptor implements NestInterceptor {
  constructor(
    private readonly accessPolicyService: SharedAccessPolicyService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user;

    const { teamsIds } = this.accessPolicyService.resolveDataAccessScope(user);
    request[REQUEST_CONTEXT_KEYS.ACCESS_SCOPE] = { teamsIds };

    return next.handle();
  }
}
