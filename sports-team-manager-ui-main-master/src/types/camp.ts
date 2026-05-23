import { CampTraining } from "./camp-training";
import { Injury } from "./injury";
import { Season } from "./season";
import { Team } from "./team";

export type Camp = {
  id: string;

  team: Team;

  season: Season;

  name: string;

  description: string;

  location: string;

  startDate: Date;

  endDate: Date;

  documents: string[];

  createdAt: Date;

  updatedAt: Date;

  //TODO
  attendances: any[];

  //TODO
  injuries: Injury[];

  //TODO
  campTrainings: CampTraining[];
};
