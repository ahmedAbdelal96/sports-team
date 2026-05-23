import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateTeamVM {
  @IsNotEmpty()
  @MinLength(3)
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  arabicName?: string;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  subscriptionStart: Date;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  subscriptionEnd: Date;

  @IsNotEmpty()
  @IsString()
  clubId: string;

  @IsNotEmpty()
  @IsString()
  sportId: string;

  @IsOptional()
  @IsString()
  logo?: string;
}

export class UpdateTeamVM extends PartialType(CreateTeamVM) {}
