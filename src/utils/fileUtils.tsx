import React from 'react';
import { FileOutlined } from '@ant-design/icons';

export const getFileIcon = (fileName: string) => {
  // Simple implementation - just return a generic file icon for now
  return <FileOutlined style={{ fontSize: 32, color: '#8c8c8c' }} />;
};

export const getFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const isTextFile = (fileName: string): boolean => {
  const textExtensions = [
    'txt', 'md', 'json', 'xml', 'csv', 'log', 'js', 'ts', 'jsx', 'tsx',
    'html', 'css', 'scss', 'sass', 'less', 'py', 'java', 'cpp', 'c', 'h',
    'php', 'rb', 'go', 'rs', 'swift', 'kt', 'scala', 'sh', 'bat', 'ps1'
  ];
  
  const extension = fileName.split('.').pop()?.toLowerCase();
  return textExtensions.includes(extension || '');
};