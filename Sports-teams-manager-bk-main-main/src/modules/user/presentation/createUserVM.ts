import { Type } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';
import { GenderType } from 'src/types/gender.types';

export class CreateUserVM {
  @IsOptional()
  clubId: string;

  @IsOptional()
  teamsIds: string[];

  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  arabicName?: string;

  @IsNotEmpty()
  @IsString()
  roleId: string;

  @IsNotEmpty()
  @IsString()
  civilNumber: string;

  @IsNotEmpty()
  @IsString()
  nationality: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @IsString()
  phone: string;

  @IsNotEmpty()
  @IsEnum(GenderType, { message: 'gender must be one of: MALE, FEMALE' })
  gender: GenderType;

  @IsOptional()
  @Type(() => Date)
  birthDate: Date;

  @IsOptional()
  @IsString()
  avatar: string;

  @IsOptional()
  @IsString()
  FCMToken: string;
}
