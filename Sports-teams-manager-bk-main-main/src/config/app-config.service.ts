import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IConfigService } from 'src/config/config.service.interface';

@Injectable()
export class AppConfigService implements IConfigService {
  constructor(private readonly configService: ConfigService) {}

  getPort(): number {
    return this.configService.get<number>('app.port');
  }
  getClientUrl(): string {
    return this.configService.get<string>('app.clientUrl');
  }
  getServerUrl(): string {
    return this.configService.get<string>('app.serverUrl');
  }
  getDBUrl(): string {
    return this.configService.get<string>('app.databaseUrl');
  }
  getNodeENV(): string {
    return this.configService.get<string>('app.environment');
  }

  getJWTAccessSecret(): string {
    return this.configService.get<string>('jwt.secret');
  }
  getJWTExpireTime(): string {
    return this.configService.get<string>('jwt.expiresIn');
  }

  getMailgunAPIKey(): string {
    return this.configService.get<string>('mailgun.apiKey');
  }
  getMailgunDomain(): string {
    return this.configService.get<string>('mailgun.mailGunDomain');
  }
  getMailgunEmail(): string {
    return this.configService.get<string>('mailgun.mailGunEmail');
  }
  getFirebaseProjectId(): string {
    return this.configService.get<string>('firebase.projectId');
  }
  getFirebasePrivateKey(): string {
    return this.configService.get<string>('firebase.privateKey');
  }
  getFirebaseClientEmail(): string {
    return this.configService.get<string>('firebase.clientEmail');
  }
}
