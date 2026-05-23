export type Result<T> = {
  status: boolean;
  data: T | null;
  message: string | null;
  fieldErrors?: Record<string, string>;
};
