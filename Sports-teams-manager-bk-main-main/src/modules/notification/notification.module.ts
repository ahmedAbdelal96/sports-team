import { Module } from '@nestjs/common';
import { EmailModule } from './email/email.module';
import { PushNotificationModule } from './push-notification/push-notification.module';

@Module({
  imports: [EmailModule, PushNotificationModule],
  exports: [EmailModule, PushNotificationModule],
})
export class NotificationModule {}
