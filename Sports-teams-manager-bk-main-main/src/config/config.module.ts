import { Module } from '@nestjs/common';
import { ConfigModule as NestConfigModule } from '@nestjs/config';
import appConfig from 'src/config/app.config';
import { CONFIG_SERVICE } from 'src/config/config.service.interface';
import { validateEnvVariables } from 'src/config/env/validate-env';
import jwtConfig from 'src/config/jwt.config';
import mailgunConfig from 'src/config/mailgun.config';
import notificationConfig from 'src/config/notification.config';
import { AppConfigService } from './app-config.service';

@Module({
  imports: [
    NestConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, jwtConfig, mailgunConfig, notificationConfig],
      validate: validateEnvVariables,
    }),
  ],
  providers: [
    {
      provide: CONFIG_SERVICE,
      useClass: AppConfigService,
    },
  ],
  exports: [CONFIG_SERVICE],
})
export class AppConfigModule {}
