import React from 'react';
import { Modal, Text, ScrollArea, Code, Image, Center, Loader } from '@mantine/core';
import { ViewFileResponse } from '../types/file';

interface FileViewerProps {
  opened: boolean;
  onClose: () => void;
  fileContent: ViewFileResponse | null;
  loading: boolean;
}

const FileViewer: React.FC<FileViewerProps> = ({
  opened,
  onClose,
  fileContent,
  loading
}) => {
  const renderContent = () => {
    if (loading) {
      return (
        <Center h={200}>
          <Loader />
        </Center>
      );
    }

    if (!fileContent) {
      return <Text>No content available</Text>;
    }

    const { filename, content } = fileContent;
    const extension = filename.toLowerCase().split('.').pop();

    if (['jpg', 'jpeg', 'png', 'gif'].includes(extension || '')) {
      const blob = new Blob([Uint8Array.from(content, c => c.charCodeAt(0))]);
      const imageUrl = URL.createObjectURL(blob);
      return (
        <Center>
          <Image
            src={imageUrl}
            alt={filename}
            maw="100%"
            h="auto"
          />
        </Center>
      );
    }

    if (['txt', 'json', 'csv'].includes(extension || '')) {
      return (
        <ScrollArea h={400}>
          <Code block>
            {content}
          </Code>
        </ScrollArea>
      );
    }

    return (
      <Text c="dimmed">
        File preview not available for this file type. You can download the file to view it.
      </Text>
    );
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={fileContent?.filename || 'File Viewer'}
      size="lg"
    >
      {renderContent()}
    </Modal>
  );
};

export default FileViewer;
