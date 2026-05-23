import { PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateContractPaymentVM {
  @IsNotEmpty()
  @Type(() => Number)
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  paymentDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  dateOfReceipt: Date;

  @IsNotEmpty()
  @IsString()
  contractId: string;

  @IsOptional()
  @IsArray()
  documents?: string[];

  @IsOptional()
  @IsString()
  description?: string;
}

export class UpdateContractPaymentVM extends PartialType(
  CreateContractPaymentVM,
) {}
