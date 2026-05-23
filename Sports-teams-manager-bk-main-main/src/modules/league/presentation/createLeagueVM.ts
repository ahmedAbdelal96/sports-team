import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateLeagueVM {
  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsOptional()
  @IsString()
  arabicName: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  location: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  endDate: Date;
}

export class UpdateLeagueVM extends PartialType(CreateLeagueVM) {}
