import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsEmpty,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { Severity } from 'src/types/severity.types';

export class CreateInjuryVM {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsEmpty()
  seasonId: string;

  @IsOptional()
  @IsString()
  reason: string;

  @IsOptional()
  @IsString()
  injuryNumber: string;

  @IsOptional()
  @IsString()
  treatmentDuration: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  treatmentCost: number;

  @IsOptional()
  @IsEnum(Severity)
  severity: Severity;

  @IsOptional()
  @IsString()
  trainingSessionId: string;

  @IsOptional()
  @IsString()
  matchId: string;

  @IsOptional()
  @IsString()
  campId: string;

  @IsOptional()
  @IsString()
  fitnessScheduleId: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  fromDate: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  toDate: Date;
}

export class UpdateInjuryVM extends PartialType(CreateInjuryVM) {}
