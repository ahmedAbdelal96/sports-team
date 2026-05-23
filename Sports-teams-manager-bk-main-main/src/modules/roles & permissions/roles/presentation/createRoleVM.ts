import { IsArray, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateRoleVM {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  name: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  arabicName: string;

  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  permissionsIds: string[];
}
