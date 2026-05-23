import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
} from 'class-validator';
import { TrainingSessionStatus } from 'src/types/training-session-status.type';

export class CreateTrainingSessionVM {
  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsNotEmpty()
  @IsString()
  hallId: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  endDate: Date;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  @IsPositive()
  duration: number;

  @IsOptional()
  @IsEnum(TrainingSessionStatus)
  status: TrainingSessionStatus;
}

export class UpdateTrainingSessionVM extends PartialType(
  CreateTrainingSessionVM,
) {}
