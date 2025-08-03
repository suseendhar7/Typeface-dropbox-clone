import React, { useState, useEffect } from 'react';
import { Stack, Title, Space } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { FileWithPath } from '@mantine/dropzone';
import FileUpload from './FileUpload';
import FileList from './FileList';
import FileViewer from './FileViewer';
import { fileAPI } from '../services/api';
import { FileData, ViewFileResponse } from '../types/file';

const FileManager: React.FC = () => {
  const [files, setFiles] = useState<FileData[]>([]);
  const [, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerContent, setViewerContent] = useState<ViewFileResponse | null>(null);
  const [viewerLoading, setViewerLoading] = useState(false);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const fetchedFiles = await fileAPI.getFiles();
      setFiles(fetchedFiles);
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Failed to fetch files',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleFileUpload = async (uploadedFiles: FileWithPath[]) => {
    if (uploadedFiles.length === 0) return;

    const file = uploadedFiles[0];
    setUploading(true);

    try {
      const response = await fileAPI.uploadFile(file);
      notifications.show({
        title: 'Success',
        message: response.message,
        color: 'green',
      });
      await fetchFiles();
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Failed to upload file';
      notifications.show({
        title: 'Upload Error',
        message: errorMessage,
        color: 'red',
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = async (fileId: number) => {
    try {
      await fileAPI.downloadFile(fileId);
      notifications.show({
        title: 'Success',
        message: 'File download started',
        color: 'green',
      });
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Failed to download file',
        color: 'red',
      });
    }
  };

  const handleView = async (fileId: number) => {
    try {
      setViewerLoading(true);
      setViewerOpen(true);
      const content = await fileAPI.viewFile(fileId);
      setViewerContent(content);
    } catch (error) {
      notifications.show({
        title: 'Error',
        message: 'Failed to load file content',
        color: 'red',
      });
      setViewerOpen(false);
    } finally {
      setViewerLoading(false);
    }
  };

  const handleViewerClose = () => {
    setViewerOpen(false);
    setViewerContent(null);
  };

  return (
    <Stack gap="lg">
      <Title order={2}>File Management</Title>
      
      <FileUpload 
        onFileUpload={handleFileUpload} 
        loading={uploading}
      />
      
      <Space h="md" />
      
      <Title order={3}>Your Files</Title>
      <FileList 
        files={files}
        onDownload={handleDownload}
        onView={handleView}
      />
      
      <FileViewer
        opened={viewerOpen}
        onClose={handleViewerClose}
        fileContent={viewerContent}
        loading={viewerLoading}
      />
    </Stack>
  );
};

export default FileManager;
