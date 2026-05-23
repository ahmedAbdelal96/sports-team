import { CurrentUser } from 'src/types/current-user.interface';
import { ContractPayment } from './contract-payment.entity';
import { Contract } from './contract.entity';

export interface IContractRepository {
  create(contract: Contract): Promise<Contract>;
  update(id: string, contract: Partial<Contract>): Promise<Contract>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Contract[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Contract | null>;
  findByIds(ids: string[]): Promise<Contract[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteContractDocuments(id: string, documents: string[]): Promise<void>;

  // Contract Payment Methods
  createContractPayment(
    contractPayment: ContractPayment,
  ): Promise<ContractPayment>;
  updateContractPayment(
    id: string,
    contractPayment: Partial<ContractPayment>,
  ): Promise<ContractPayment>;
  findContractPaymentById(id: string): Promise<ContractPayment | null>;
  deleteContractPayment(id: string): Promise<void>;
  deleteContractPaymentByIds(ids: string[]): Promise<void>;
  deleteContractPaymentDocuments(
    id: string,
    documents: string[],
  ): Promise<void>;
}

export const CONTRACT_REPOSITORY = Symbol('IContractRepository');
