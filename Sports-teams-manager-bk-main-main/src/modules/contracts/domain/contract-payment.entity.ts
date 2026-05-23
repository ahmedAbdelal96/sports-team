import { generateUUID } from 'src/utils/generate-uuid';
import { Contract } from './contract.entity';

export class ContractPayment {
  constructor(
    public readonly amount: number,
    public readonly paymentDate: Date,
    public readonly dateOfReceipt: Date,
    public readonly contractId: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public documents?: string[],
    public readonly contract?: Contract,
    public readonly description?: string,
  ) {}
}
