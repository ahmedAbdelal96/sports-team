import { Attendance } from "./attendance";
import { User } from "./user";

export type AttendanceOnUser = {
  id: string;
  attendance: Attendance;
  user: User;
  status: string;
  checkInTime?: Date;
  checkOutTime?: Date;
};
