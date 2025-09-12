import React from 'react';
import { Button, Input, Space, Typography } from 'antd';
import { FolderOpenOutlined } from '@ant-design/icons';

interface FolderSelectorProps {
  selectedFolder: string;
  onFolderSelect: (folder: string) => void;
}

const FolderSelector: React.FC<FolderSelectorProps> = ({
  selectedFolder,
  onFolderSelect,
}) => {
  const handleSelectFolder = async () => {
    try {
      // This will be implemented with Electron's dialog API
      const result = await window.electronAPI.selectFolder();
      if (result && !result.canceled) {
        onFolderSelect(result.filePaths[0]);
      }
    } catch (error) {
      console.error('Error selecting folder:', error);
    }
  };

  return (
    <Space.Compact style={{ width: '100%' }}>
      <Input
        placeholder="Select a folder to manage files"
        value={selectedFolder}
        readOnly
        style={{ flex: 1 }}
        prefix={<FolderOpenOutlined />}
      />
      <Button
        type="primary"
        icon={<FolderOpenOutlined />}
        onClick={handleSelectFolder}
      >
        Browse
      </Button>
    </Space.Compact>
  );
};

export default FolderSelector;
