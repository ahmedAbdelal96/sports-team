import { Module } from '@nestjs/common';
import { AppConfigModule } from 'src/config/config.module';
import { PUSH_NOTIFICATION_SERVICE } from './domain/push-notification.service.interface';
import { FirebaseService } from './firebase/firebase.service';
import { NotificationController } from './push-notification.controller';

@Module({
  imports: [AppConfigModule],
  controllers: [NotificationController],
  providers: [
    { provide: PUSH_NOTIFICATION_SERVICE, useClass: FirebaseService },
  ],
  exports: [PUSH_NOTIFICATION_SERVICE],
})
export class PushNotificationModule {}
