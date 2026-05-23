import { PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateHallVM {
  @IsNotEmpty()
  @IsString()
  clubId: string;

  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsNotEmpty()
  @IsString()
  location: string;
}

export class UpdateHallVM extends PartialType(CreateHallVM) {}
