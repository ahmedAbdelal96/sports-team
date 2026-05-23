import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsEmpty,
  IsEnum,
  IsNotEmpty,
  IsString,
} from 'class-validator';
import { WeekDays } from 'src/types/week-days';

export class CreateFitnessScheduleVM {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsEmpty()
  seasonId: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  endDate: Date;

  @IsNotEmpty()
  @IsArray()
  @IsEnum(WeekDays, { each: true })
  weekDays: WeekDays[];
}

export class UpdateFitnessScheduleVM extends PartialType(
  CreateFitnessScheduleVM,
) {}
