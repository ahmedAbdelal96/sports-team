import { Camp } from "./camp";

export type CampTraining = {
  id: string;

  name: string;

  description: string;

  startDate: Date;

  duration: number;

  camp: Camp;

  createdAt: Date;

  updatedAt: Date;
};
