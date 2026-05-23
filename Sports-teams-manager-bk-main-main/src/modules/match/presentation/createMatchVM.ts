import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { MatchLocation } from 'src/types/match-location-type';

export class CreateMatchVM {
  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsOptional()
  @IsString()
  leagueId: string;

  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  arabicName: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  date: Date;

  @IsOptional()
  @IsEnum(MatchLocation)
  matchLocation: MatchLocation;

  @IsOptional()
  @IsString()
  hallId: string;

  @IsNotEmpty()
  @IsString()
  opponent: string;

  @IsOptional()
  @IsString()
  resultType: string;

  @IsOptional()
  @IsString()
  score: string;

  @IsOptional()
  mainPlayersIds?: string[];

  @IsOptional()
  subPlayersIds?: string[];

  @IsOptional()
  administrativesIds?: string[];

  @IsOptional()
  documents?: string[];
}

export class UpdateMatchVM extends PartialType(CreateMatchVM) {}
