export interface FileData {
  id: number;
  filename: string;
  file_size: number;
  mime_type: string;
  upload_date: string;
}

export interface UploadResponse {
  message: string;
  file: FileData;
}

export interface ViewFileResponse {
  filename: string;
  content: string;
}
