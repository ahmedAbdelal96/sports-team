declare module "@files-ui/react" {
  import type * as React from "react";

  export type ExtFile = {
    file: File;
    [key: string]: unknown;
  };

  export type DropzoneProps = {
    onChange?: (files: ExtFile[]) => void;
    value?: ExtFile[];
    accept?: string;
    maxFiles?: number;
    label?: string;
    autoClean?: boolean;
    children?: React.ReactNode;
  };

  export const Dropzone: React.FC<DropzoneProps>;

  export type FileMosaicProps = {
    file: File;
    onDelete?: () => void;
    info?: boolean;
    preview?: boolean;
  };

  export const FileMosaic: React.FC<FileMosaicProps>;

  export type AvatarProps = {
    src?: string | File | null;
    size?: number;
    className?: string;
    variant?: "circle" | "square" | string;
    onChange?: (selectedFile: File) => void;
    label?: string;
    emptyLabel?: string;
    changeLabel?: string;
    accept?: string;
    alt?: string;
  };

  export const Avatar: React.FC<AvatarProps>;
}
