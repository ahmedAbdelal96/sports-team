import { Club } from "./club";
import { Team } from "./team";

export type Sport = {
  id: string;
  name: string;
  arabicName: string;
  logo: string;
  clubs: Club[];
  teams: Team[];
  createdAt: Date;
  updatedAt: Date;
};
