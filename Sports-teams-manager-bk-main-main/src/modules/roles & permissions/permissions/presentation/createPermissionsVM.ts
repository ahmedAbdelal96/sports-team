import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmpty,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

export class CreatePermissionVM {
  @IsEmpty()
  @IsString()
  customerId: string;

  @IsNotEmpty()
  @IsString()
  code: string;

  @IsNotEmpty()
  @IsString()
  category: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  name: string;

  @IsOptional()
  @IsString()
  tooltip: string;

  @IsNotEmpty()
  @Type(() => Boolean)
  @IsBoolean()
  privateRole: boolean;
}
