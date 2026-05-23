import { Global, Module } from '@nestjs/common';
import { SharedLoggerService } from './logger/logger.service';
import { GlobalExceptionFilter } from './global-exception.filter';
import { GlobalResponseInterceptor } from './global-response.interceptor';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { SharedAccessPolicyService } from './shared-access-policy';
import { AccessScopeInterceptor } from 'src/presentation/interceptors/access-scope.interceptor';

@Global()
@Module({
  providers: [
    SharedLoggerService,
    SharedAccessPolicyService,
    AccessScopeInterceptor,
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: GlobalResponseInterceptor },
  ],
  exports: [
    SharedLoggerService,
    SharedAccessPolicyService,
    AccessScopeInterceptor,
  ],
})
export class SharedModule {}
