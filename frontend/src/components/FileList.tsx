import React from 'react';
import {
  Table,
  Group,
  Text,
  ActionIcon,
  ScrollArea,
  Badge,
  Card,
} from '@mantine/core';
import { IconDownload, IconEye, IconFile } from '@tabler/icons-react';
import { FileData } from '../types/file';

interface FileListProps {
  files: FileData[];
  onDownload: (fileId: number) => void;
  onView: (fileId: number) => void;
}

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

const getMimeTypeColor = (mimeType: string): string => {
  if (mimeType.startsWith('image/')) return 'blue';
  if (mimeType.startsWith('text/')) return 'green';
  if (mimeType.includes('pdf')) return 'red';
  if (mimeType.includes('json')) return 'orange';
  if (mimeType.includes('csv')) return 'teal';
  return 'gray';
};

const FileList: React.FC<FileListProps> = ({ files, onDownload, onView }) => {
  if (files.length === 0) {
    return (
      <Card withBorder p="xl">
        <Group justify="center">
          <IconFile size={48} color="gray" />
          <Text c="dimmed" size="lg">
            No files uploaded yet
          </Text>
        </Group>
      </Card>
    );
  }

  const rows = files.map((file) => (
    <Table.Tr key={file.id}>
      <Table.Td>
        <Group gap="sm">
          <IconFile size={20} />
          <Text size="sm" fw={500}>
            {file.filename}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <Badge color={getMimeTypeColor(file.mime_type)} variant="light">
          {file.mime_type}
        </Badge>
      </Table.Td>
      <Table.Td>
        <Text size="sm">{formatFileSize(file.file_size)}</Text>
      </Table.Td>
      <Table.Td>
        <Text size="sm">
          {new Date(file.upload_date).toLocaleDateString()}
        </Text>
      </Table.Td>
      <Table.Td>
        <Group gap="xs">
          <ActionIcon
            variant="subtle"
            color="blue"
            onClick={() => onView(file.id)}
          >
            <IconEye size={16} />
          </ActionIcon>
          <ActionIcon
            variant="subtle"
            color="green"
            onClick={() => onDownload(file.id)}
          >
            <IconDownload size={16} />
          </ActionIcon>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <Card withBorder>
      <ScrollArea>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>File Name</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Size</Table.Th>
              <Table.Th>Upload Date</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>
    </Card>
  );
};

export default FileList;
