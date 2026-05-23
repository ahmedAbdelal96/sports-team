import { PartialType } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCertificateVM {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsOptional()
  @IsString()
  details: string;

  @IsOptional()
  documents: string[];
}

export class UpdateCertificateVM extends PartialType(CreateCertificateVM) {}
