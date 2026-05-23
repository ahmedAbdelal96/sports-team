import { Team } from "./team";

export type Regulation = {
  id: string;
  name: string;
  description: string;
  team: Team;
  documents: string[];
  createdAt: Date;
  updatedAt: Date;
};
