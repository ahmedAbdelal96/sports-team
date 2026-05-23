import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCampVM {
  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  arabicName: string;

  @IsOptional()
  @IsString()
  description: string;

  @IsNotEmpty()
  @IsString()
  location: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  endDate: Date;
}

export class UpdateCampVM extends PartialType(CreateCampVM) {}
