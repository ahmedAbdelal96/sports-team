import { User } from "./user";

export type Certificate = {
  id: string;
  name: string;
  details: string;
  user: User;
  documents: string[];
  createdAt: Date;
  updatedAt: Date;
};
