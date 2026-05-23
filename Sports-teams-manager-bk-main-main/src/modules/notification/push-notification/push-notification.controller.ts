import { Body, Controller, Get, Inject, Post, Req } from '@nestjs/common';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from 'src/presentation/decorators/permissions.decorator';
import { PUSH_NOTIFICATION_SERVICE } from './domain/push-notification.service.interface';
import { FirebaseService } from './firebase/firebase.service';
import {
  sendNotificationDeviceDTO,
  sendNotificationTopicDTO,
} from './push-notification.dto';

@Controller('notification')
export class NotificationController {
  constructor(
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly FirebaseService: FirebaseService,
  ) {}

  @Get()
  async getNotificationLim20(@Req() req: Request) {
    return await this.FirebaseService.getRecentNotifications(req.user);
  }

  @Post('topic')
  @PermissionsMetaData(PermissionsEnum.send_notifications)
  async sendNotificationToTopic(
    @Body() pushNotification: sendNotificationTopicDTO,
  ) {
    return await this.FirebaseService.sendToTopic(pushNotification);
  }

  @Post('device')
  @PermissionsMetaData(PermissionsEnum.send_notifications)
  async sendNotificationToDevice(
    @Body() pushNotification: sendNotificationDeviceDTO,
  ) {
    return await this.FirebaseService.sendToDevice(pushNotification);
  }
}
