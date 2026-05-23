import { Module } from '@nestjs/common';
import { AppConfigModule } from 'src/config/config.module';
import { EMAIL_SERVICE } from './domain/email.service.interface';
import { MailgunService } from './mailgun/mailgun.service';

@Module({
  imports: [AppConfigModule],
  providers: [{ provide: EMAIL_SERVICE, useClass: MailgunService }],
  exports: [EMAIL_SERVICE],
})
export class EmailModule {}
