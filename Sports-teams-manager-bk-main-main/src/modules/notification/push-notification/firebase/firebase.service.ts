import { Injectable } from '@nestjs/common';
import * as firebase from 'firebase-admin';
import * as path from 'path';
import { PrismaService } from 'src/modules/database/prisma.service';
import { FirebaseDevice } from '../domain/firebase.device.entity';
import { FirebaseTopic } from '../domain/firebase.topic.entity';
import { IPushNotificationService } from '../domain/push-notification.service.interface';

firebase.initializeApp({
  credential: firebase.credential.cert(
    path.join(process.cwd(), 'firebase-adminsdk.json'),
  ),
});

@Injectable()
export class FirebaseService implements IPushNotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async sendToTopic(notification: FirebaseTopic) {
    try {
      await firebase
        .messaging()
        .send({
          notification: {
            title: notification.title,
            body: notification.body,
          },
          topic: notification.topic,
          data: {
            deep_link: `${process.env.SERVER_URL}${notification.data}`,
          },
          android: {
            ttl: 86400,
            priority: 'high',
            notification: {
              sound: 'default',
              channelId: 'default',
            },
          },
          apns: {
            headers: {
              'apns-priority': '10',
              'apns-expiration': '1672531199',
            },
            payload: {
              aps: {
                contentAvailable: true,
                sound: 'default',
              },
            },
          },
        })
        .catch((error: any) => {
          console.error(error);
        });

      await this.prisma.notification.create({
        data: {
          title: notification.title,
          body: notification.body,
          deepLink: notification.data,
          topic: notification.topic,
          readOrNot: notification.readOrNot,
          eventDate: notification.eventDate,
        },
      });

      return { message: 'Notification sent to users' };
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async sendToDevice(notification: FirebaseDevice) {
    try {
      await firebase
        .messaging()
        .send({
          notification: {
            title: notification.title,
            body: notification.body,
          },
          token: notification.FCMToken,
          data: {
            deep_link: notification.data,
          },
          android: {
            ttl: 86400,
            priority: 'high',
            notification: {
              sound: 'default',
              channelId: 'default',
            },
          },
          apns: {
            headers: {
              'apns-priority': '10',
              'apns-expiration': '1672531199',
            },
            payload: {
              aps: {
                contentAvailable: true,
                sound: 'default',
              },
            },
          },
        })
        .catch((error: any) => {
          console.error(error);
        });

      const user = await this.prisma.user.findFirst({
        where: { FCMToken: notification.FCMToken },
      });

      if (user) {
        await this.prisma.notification.create({
          data: {
            title: notification.title,
            body: notification.body,
            deepLink: notification.data,
            userId: user.id,
            readOrNot: notification.readOrNot,
            eventDate: notification.eventDate,
          },
        });
      }
      return { message: 'Notification sent to user' };
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  async updateFCMToken(topic: string, oldToken: string, newToken: string) {
    if (oldToken) await this.unSubscribeFromTopic(oldToken, topic);
    await this.subscribeToTopic(newToken, topic);
  }

  async unSubscribeFromTopic(token: string, topic: string): Promise<void> {
    await firebase.messaging().unsubscribeFromTopic(token, topic);
  }

  async subscribeToTopic(token: string, topic: string): Promise<void> {
    await firebase.messaging().subscribeToTopic(token, topic);
  }

  async getRecentNotifications(user: any) {
    return await this.prisma.notification.findMany({
      where: {
        OR: [
          { userId: user.id },
          { topic: user.clubId },
          { topic: user.teamId },
          { topic: user.sportId },
          { topic: 'all' },
        ],
      },
      take: 20,
      orderBy: { createdAt: 'desc' },
    });
  }
}
