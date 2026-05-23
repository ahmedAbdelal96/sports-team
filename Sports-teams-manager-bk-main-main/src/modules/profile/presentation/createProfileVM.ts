import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsDate, IsEnum, IsOptional, IsString } from 'class-validator';
import { LeftOrRight } from 'src/types/left-right.types';
import { PlayerStatus } from 'src/types/player-status.type';

export class CreateProfileVM {
  @IsOptional()
  @IsString()
  passportNumber?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  arabicAddress?: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  civilNumberExpireDate?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  passportNumberStartDate?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  passportNumberExpireDate?: Date;

  @IsOptional()
  @IsString()
  tall?: string;

  @IsOptional()
  @IsString()
  weight?: string;

  @IsOptional()
  @IsString()
  tshirtNumber?: string;

  @IsOptional()
  @IsString()
  position?: string;

  @IsOptional()
  @IsString()
  birthLocation?: string;

  @IsOptional()
  @IsEnum(PlayerStatus)
  playerStatus?: PlayerStatus;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  dateLoanedFromClub?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  dateLoanedToClub?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  loanStartDate?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  loanEndDate?: Date;

  @IsOptional()
  @IsString()
  loanedToClub?: string;

  @IsOptional()
  @IsString()
  loanedFromClub?: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  clubJoinDate?: Date;

  @IsOptional()
  @IsString()
  previousClub?: string;

  @IsOptional()
  @IsEnum(LeftOrRight)
  leftOrRight?: LeftOrRight;
}

export class UpdateProfileVM extends PartialType(CreateProfileVM) {}
