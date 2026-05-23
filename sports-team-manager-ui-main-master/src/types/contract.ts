import { ContractPayment } from "./contract-payment";
import { Season } from "./season";
import { Team } from "./team";
import { User } from "./user";

export type Contract = {
  id: string;
  user: User;
  team: Team;
  season: Season;
  totalDues: number;
  amountRecieved: number;
  documents: string[];
  contractPayments: ContractPayment[];
  createdAt: Date;
  updatedAt: Date;
};
