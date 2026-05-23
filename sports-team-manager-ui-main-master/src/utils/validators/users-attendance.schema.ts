import { messages } from "@/config/messages";
import { z } from "zod";

// Function to create schema with conditional requirement for typeId
export const UserAttendanceSchema = z.object({
  attendanceUsers: z.array(
    z
      .object({
        userId: z.string().min(1, { message: messages.userIsRequired }),
        status: z.string().min(1, { message: messages.statusIsRequired }),
        checkInTime: z.coerce.date().optional(),
        checkOutTime: z.coerce.date().optional(),
      })
      .refine(
        (data) => {
          // Only require checkInTime and checkOutTime if status is PRESENT
          if (data.status === "PRESENT") {
            return (
              data.checkInTime !== undefined && data.checkOutTime !== undefined
            );
          }
          return true;
        },
        {
          message: messages.checkInAndCheckOutRequired,
          path: ["checkInTime", "checkOutTime"],
        }
      )
  ),
});

export type UserAttendanceFormInput = z.infer<typeof UserAttendanceSchema>;
