import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateCampTrainingVM {
  @IsNotEmpty()
  @IsString()
  campId: string;

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  duration: number;
}

export class UpdateCampTrainingVM extends PartialType(CreateCampTrainingVM) {}
