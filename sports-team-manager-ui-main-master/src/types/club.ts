import { Hall } from "./hall";
import { Sport } from "./sport";
import { Team } from "./team";

export type Club = {
  id: string;
  name: string;
  arabicName: string;
  country?: string;
  location?: string;
  arabicLocation?: string;
  logo?: string;
  halls?: Hall[];
  teams?: Team[];
  sports?: Sport[];
  createdAt?: Date;
  updatedAt?: Date;
};
