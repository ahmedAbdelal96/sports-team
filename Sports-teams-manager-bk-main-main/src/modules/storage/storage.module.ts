import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { join } from 'path';
import { URLS } from 'src/enums/url.enum';
import { STORAGE_SERVICE } from 'src/modules/storage/domain/storage.service.interface';
import { AppConfigModule } from '../../config/config.module';
import { LocalStorageService } from './local/local-storage.service';
@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'uploads'),
      serveRoot: `${URLS.UPLOADS}/`,
    }),
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 3,
      },
    ]),
    AppConfigModule,
  ],
  providers: [
    { provide: STORAGE_SERVICE, useClass: LocalStorageService },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
  exports: [STORAGE_SERVICE],
})
export class StorageModule {}
