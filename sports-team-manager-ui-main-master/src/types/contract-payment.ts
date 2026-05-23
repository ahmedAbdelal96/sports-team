import { Contract } from "./contract";

export type ContractPayment = {
  id: string;
  amount: number;
  paymentDate: Date;
  dateOfReceipt: Date;
  contract: Contract;
  documents: string[];
  description: string;
  createdAt: Date;
  updatedAt: Date;
};
