import { PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateClubVM {
  @IsNotEmpty()
  @MinLength(3)
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  arabicName?: string;

  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsString()
  location?: string;

  @IsOptional()
  @IsString()
  arabicLocation?: string;

  @IsOptional()
  @IsString()
  logo?: string;
}

export class UpdateClubVM extends PartialType(CreateClubVM) {}
