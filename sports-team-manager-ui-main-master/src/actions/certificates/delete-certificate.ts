"use server";

import { routes } from "@/config/routes";
import axiosInterceptorInstance from "@/utils/axiosConfig";
import { revalidatePath } from "next/cache";

export const deleteCertificate = async (ids: string[]): Promise<any> => {
  try {
    const queryString = ids.join(",");
    const response = await axiosInterceptorInstance.delete(
      `/certificates?ids=${queryString}`
    );
    revalidatePath("/user", "layout");
    return response.data;
  } catch (error) {
    throw error;
  }
};
