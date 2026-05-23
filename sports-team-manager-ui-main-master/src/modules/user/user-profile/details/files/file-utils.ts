/**
 * Utility functions for file handling
 */

// Check if the file type is an image
export const isImage = (type: string): boolean => {
  if (!type) return false;
  return (
    type.toLowerCase().includes("image") ||
    type.toLowerCase().match(/\.(jpe?g|png|gif|bmp|webp|svg)$/i) !== null
  );
};

// Check if the file type is a PDF
export const isPdf = (type: string): boolean => {
  if (!type) return false;
  return (
    type.toLowerCase().includes("pdf") ||
    type.toLowerCase().match(/\.pdf$/i) !== null
  );
};

// Determine file type from URL or mime type
export const getFileType = (file: any): string => {
  if (!file) return "";

  // If file has type or mimetype property, use it
  if (file.type) return file.type;
  if (file.mimetype) return file.mimetype;

  // Try to determine type from URL by looking for file extension
  if (typeof file === "string") {
    const url = file.toLowerCase();
    if (url.match(/\.(jpe?g|png|gif|bmp|webp|svg)$/i)) return "image";
    if (url.match(/\.pdf$/i)) return "application/pdf";
    if (url.match(/\.(doc|docx)$/i)) return "document";
    if (url.match(/\.(xls|xlsx)$/i)) return "spreadsheet";
    if (url.match(/\.(zip|rar)$/i)) return "archive";
  }

  // Default
  return "application/octet-stream";
};

// Get file extension from file type or URL
export const getFileExtension = (file: any): string => {
  if (!file) return "FILE";

  // Try to get from type or mimetype
  const fileType = getFileType(file);
  if (fileType && fileType.includes("/")) {
    const ext = fileType.split("/")[1]?.toUpperCase();
    if (ext) return ext;
  }

  // Try to extract from URL or name
  if (typeof file === "string") {
    const match = file.match(/\.([^.]+)$/);
    if (match) return match[1].toUpperCase();
  }

  // Try to get from name or originalName
  if (file.name) {
    const match = file.name.match(/\.([^.]+)$/);
    if (match) return match[1].toUpperCase();
  }

  if (file.originalName) {
    const match = file.originalName.match(/\.([^.]+)$/);
    if (match) return match[1].toUpperCase();
  }

  // Default
  return "FILE";
};

// Get friendly file type name from mime type or extension
export const getFileTypeName = (file: any): string => {
  if (!file) return "Unknown";

  const fileType = getFileType(file);
  const ext = getFileExtension(file);

  if (isImage(fileType)) return "Image";
  if (isPdf(fileType)) return "PDF";

  // Common file types
  if (fileType.includes("word") || ext === "DOC" || ext === "DOCX")
    return "Word Document";
  if (
    fileType.includes("excel") ||
    fileType.includes("spreadsheet") ||
    ext === "XLS" ||
    ext === "XLSX"
  )
    return "Spreadsheet";
  if (fileType.includes("powerpoint") || ext === "PPT" || ext === "PPTX")
    return "Presentation";
  if (
    fileType.includes("zip") ||
    fileType.includes("compressed") ||
    ext === "ZIP" ||
    ext === "RAR"
  )
    return "Archive";
  if (fileType.includes("text") || ext === "TXT") return "Text Document";

  // Return the extension if we have it
  if (ext !== "FILE") return `${ext} File`;

  return "Document";
};

// Get appropriate file thumbnail URL
export const getFileThumbnail = (file: any): any => {
  if (!file) return null;

  const fileType = getFileType(file);

  // For images, use the image itself
  if (isImage(fileType)) {
    return file;
  }

  // For PDFs, if there's a thumbnail available use it
  if (isPdf(fileType) && file.thumbnail) {
    return file.thumbnail;
  }

  // Otherwise return null to use the icon fallback
  return null;
};

// Open file in a new tab
export const openFileInNewTab = (file: any): void => {
  if (!file) {
    console.error("File URL not available");
    return;
  }

  const fileUrl = typeof file === "string" ? file : file?.url || "";
  if (!fileUrl) {
    console.error("File URL not available");
    return;
  }

  window.open(fileUrl, "_blank", "noopener,noreferrer");
};

// Download file programmatically
export const downloadFile = (file: any): void => {
  if (!file) return;

  const fileUrl = typeof file === "string" ? file : file?.url || "";
  const fileName = file?.name || file?.originalName || "download";

  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
