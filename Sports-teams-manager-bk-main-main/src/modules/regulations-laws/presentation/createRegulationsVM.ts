import { PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateRegulationsAndLawsVM {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsNotEmpty()
  @IsString()
  description: string;
}

export class UpdateRegulationsAndLawsVM extends PartialType(
  CreateRegulationsAndLawsVM,
) {}
