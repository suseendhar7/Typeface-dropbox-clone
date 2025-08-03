import axios from 'axios';
import { FileData, UploadResponse, ViewFileResponse } from '../types/file';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const fileAPI = {
  uploadFile: async (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post<UploadResponse>('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  },

  getFiles: async (): Promise<FileData[]> => {
    const response = await api.get<FileData[]>('/files');
    return response.data;
  },

  downloadFile: async (fileId: number): Promise<void> => {
    const response = await api.get(`/download/${fileId}`, {
      responseType: 'blob',
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    
    const contentDisposition = response.headers['content-disposition'];
    const filename = contentDisposition
      ? contentDisposition.split('filename=')[1]?.replace(/"/g, '')
      : `file-${fileId}`;
    
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },

  viewFile: async (fileId: number): Promise<ViewFileResponse> => {
    const response = await api.get<ViewFileResponse>(`/view/${fileId}`);
    return response.data;
  },
};
