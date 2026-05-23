"use server";

import { routes } from "@/config/routes";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteCertificateDocument = async (
  id: string,
  userId: string,
  documentUrl: string
): Promise<any> => {
  try {
    const response = await axiosInterceptorInstance.delete(
      `/certificates/${id}/document`,
      {
        data: {
          documentUrl,
        },
      }
    );
    revalidatePath(routes.user.details(userId));
    return response.data;
  } catch (error) {
    throw error;
  }
};
