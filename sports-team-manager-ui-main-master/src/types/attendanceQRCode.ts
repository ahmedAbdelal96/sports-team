import { Attendance } from "./attendance";
import { User } from "./user";

export type AttendanceQRCode = {
  id: string;
  user: User;
  attendance: Attendance;
  checkInQRCode: string;
  checkOutQRCode: string;
  checkInUsed: boolean;
  checkOutUsed: boolean;
  createdAt: Date;
  updatedAt: Date;
};
