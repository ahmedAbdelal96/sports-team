import { IsNotEmpty, IsOptional } from 'class-validator';
export class sendNotificationDeviceDTO {
  @IsNotEmpty()
  title: string;
  @IsNotEmpty()
  body: string;
  @IsNotEmpty()
  FCMToken: string;
  @IsOptional()
  data: string;
  @IsOptional()
  readOrNot: boolean;
  @IsOptional()
  eventDate: Date;
}

export class sendNotificationTopicDTO {
  @IsNotEmpty()
  title: string;
  @IsNotEmpty()
  body: string;
  @IsNotEmpty()
  topic: string;
  @IsOptional()
  data: string;
  @IsOptional()
  readOrNot: boolean;
  @IsOptional()
  eventDate: Date;
}
