import { Club } from "./club";
import { Match } from "./match";
import { TrainingSession } from "./training-session";

export type Hall = {
  id: string;
  name: string;
  location: string;
  images: string[];
  club: Club;
  trainingSessions: TrainingSession[];
  matches: Match[];
  createdAt: Date;
  updatedAt: Date;
};
