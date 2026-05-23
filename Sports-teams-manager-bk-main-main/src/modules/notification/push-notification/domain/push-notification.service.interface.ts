import { FirebaseDevice } from './firebase.device.entity';
import { FirebaseTopic } from './firebase.topic.entity';

export interface IPushNotificationService {
  sendToTopic(firebaseTopic: FirebaseTopic): Promise<void>;
  sendToDevice(firebaseDevice: FirebaseDevice): Promise<void>;
  updateFCMToken(
    topic: string,
    oldToken: string,
    newToken: string,
  ): Promise<void>;
  unSubscribeFromTopic(topic: string, token: string): Promise<void>;
  subscribeToTopic(token: string, topic: string): Promise<void>;
  getRecentNotifications(query: any);
}

export const PUSH_NOTIFICATION_SERVICE = Symbol('IPushNotificationService');
