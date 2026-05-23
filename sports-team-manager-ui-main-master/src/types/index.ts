export interface ActivateUser {
  password?: string;
  newPassword?: string;
  userName?: string;
}

export interface ResetPassword {
  token?: string;
  id?: string;
  newPassword?: string;
}

export type FloatingPlacement = "end" | "start";
export type FloatingSide = "top" | "right" | "bottom" | "left";
export type FloatingPosition =
  | FloatingSide
  | `${FloatingSide}-${FloatingPlacement}`;
export type ArrowPosition = "center" | "side";
export interface FloatingAxesOffsets {
  y?: number;
  x?: number;
  alignmentAxis?: number | null;
}

export interface DataTableFilterField<TData> {
  label: string;
  value: keyof TData;
  placeholder?: string;
  options?: Option[];
}
export interface Option {
  label: string;
  value: string;
  icon?: React.ComponentType<{ className?: string }>;
  withCount?: boolean;
}

export type SearchParams = Promise<{
  [key: string]: string | string[] | undefined;
}>;
