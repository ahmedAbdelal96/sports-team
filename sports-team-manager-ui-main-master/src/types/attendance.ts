import { AttendanceOnUser } from "./attendanceOnUser";
import { AttendanceQRCode } from "./attendanceQRCode";
import { Camp } from "./camp";
import { Match } from "./match";
import { Season } from "./season";
import { Team } from "./team";
import { TrainingSession } from "./training-session";

export type Attendance = {
  id: string;
  team: Team;
  match?: Match;
  trainingSession?: TrainingSession;
  camp?: Camp;
  season?: Season;
  attendanceLocation?: string;
  date?: Date;
  users: AttendanceOnUser[];
  QRCodes: AttendanceQRCode[];
  createdAt: Date;
  updatedAt: Date;
};
