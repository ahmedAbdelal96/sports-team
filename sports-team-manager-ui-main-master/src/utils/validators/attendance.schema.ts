import { messages } from "@/config/messages";
import { z } from "zod";

// form zod validation schema
export const AttendanceFormSchema = z
  .object({
    teamId: z.string().min(1, { message: messages.teamIsRequired }),
    matchId: z.string().optional().nullable(),
    trainingSessionId: z.string().optional().nullable(),
    campId: z.string().optional().nullable(),
    attendanceLocation: z.string().optional().nullable(),
    date: z.coerce.date().optional(),
  })
  .refine(
    (data) => {
      // Only one of the following should be provided
      const eventFields = [
        data.matchId,
        data.trainingSessionId,
        data.campId,
        data.attendanceLocation,
      ];
      const filledFields = eventFields.filter(
        (field) => field && field.trim() !== ""
      ).length;
      return filledFields <= 1;
    },
    {
      message:
        "Please select only one: match, training session, camp, or attendance location",
      path: ["matchId"], // This will show the error on the first field, but it applies to all
    }
  )
  .refine(
    (data) => {
      // If attendanceLocation is provided, attendanceDate is required
      if (data.attendanceLocation && data.attendanceLocation.trim() !== "") {
        return data.date !== undefined;
      }
      return true;
    },
    {
      message: "Date is required when using custom attendance location",
      path: ["attendanceDate"],
    }
  );

// Extended schema for updating attendance with user status
export const UpdateAttendanceUserStatusSchema = z.object({
  attendanceId: z.string().min(1),
  userId: z.string().min(1, { message: messages.userIsRequired }),
  status: z.string().min(1, { message: messages.statusIsRequired }),
  checkInTime: z.coerce.date().optional(),
  checkOutTime: z.coerce.date().optional(),
});

// generate form types from zod validation schema
export type AttendanceFormInput = z.infer<typeof AttendanceFormSchema>;
export type UpdateAttendanceUserStatusInput = z.infer<
  typeof UpdateAttendanceUserStatusSchema
>;
