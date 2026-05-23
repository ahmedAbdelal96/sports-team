import dayjs from "dayjs";
import "dayjs/locale/ar";
import "dayjs/locale/en";

export function formatDate(
  date?: Date,
  format: string = "DD MMM, YYYY",
  lang: string = "en"
): string {
  if (!date) return "";
  return dayjs(date).locale(lang).format(format);
}
