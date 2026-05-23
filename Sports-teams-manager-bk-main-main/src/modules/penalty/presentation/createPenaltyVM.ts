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
import { PenaltyType } from 'src/types/penalty-type';

export class CreatePenaltyVM {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsEmpty()
  issuedById: string;

  @IsEmpty()
  seasonId: string;

  @IsNotEmpty()
  @IsString()
  reason: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  resolutionDate: Date;

  @IsNotEmpty()
  @IsEnum(PenaltyType)
  penaltyType: PenaltyType;

  @IsOptional()
  @IsString()
  penaltyNumber: string;

  @IsOptional()
  @IsString()
  playground: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  fromDate: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  toDate: Date;

  @IsOptional()
  @IsNumber()
  @Type(() => Number)
  fineAmount: number;

  @IsOptional()
  @IsString()
  matchId: string;
}

export class UpdatePenaltyVM extends PartialType(CreatePenaltyVM) {}
