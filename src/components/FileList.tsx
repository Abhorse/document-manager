import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Checkbox, Button, Empty, Spin, Typography, Space } from 'antd';
import { FileTextOutlined, FolderOutlined, PlusOutlined } from '@ant-design/icons';
import { getFileIcon } from '../utils/fileUtils';
import './FileList.css';

const { Title, Text } = Typography;

interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
  size?: number;
  modified?: Date;
}

interface FileListProps {
  selectedFolder: string;
  searchQuery: string;
  showNestedFolders: boolean;
  onFileSelect: (filePath: string | null) => void;
  selectedFile: string | null;
}

const FileList: React.FC<FileListProps> = ({
  selectedFolder,
  searchQuery,
  showNestedFolders,
  onFileSelect,
  selectedFile,
}) => {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showNested, setShowNested] = useState(showNestedFolders);

  useEffect(() => {
    if (selectedFolder) {
      loadFiles();
    }
  }, [selectedFolder, showNested]);

  useEffect(() => {
    if (searchQuery) {
      searchFiles();
    } else {
      loadFiles();
    }
  }, [searchQuery]);

  const loadFiles = async () => {
    if (!selectedFolder) return;
    
    setLoading(true);
    try {
      // This will be implemented with Electron's file system API
      const fileList = await window.electronAPI.getFiles(selectedFolder, showNested);
      setFiles(fileList);
    } catch (error) {
      console.error('Error loading files:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchFiles = async () => {
    if (!selectedFolder || !searchQuery) return;
    
    setLoading(true);
    try {
      // This will be implemented with search functionality
      const searchResults = await window.electronAPI.searchFiles(selectedFolder, searchQuery);
      setFiles(searchResults);
    } catch (error) {
      console.error('Error searching files:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateFile = async () => {
    try {
      const fileName = prompt('Enter file name:');
      if (fileName) {
        await window.electronAPI.createFile(selectedFolder, fileName);
        loadFiles();
      }
    } catch (error) {
      console.error('Error creating file:', error);
    }
  };

  const handleFileClick = (file: FileItem) => {
    if (file.type === 'file') {
      onFileSelect(file.path);
    }
  };

  if (!selectedFolder) {
    return (
      <div className="file-list-empty">
        <Empty
          description="Select a folder to view files"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className="file-list">
      <div className="file-list-header">
        <Title level={5} style={{ margin: 0 }}>
          Files
        </Title>
        <Space>
          <Checkbox
            checked={showNested}
            onChange={(e) => setShowNested(e.target.checked)}
          >
            Show nested folders
          </Checkbox>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreateFile}
            size="small"
          >
            New File
          </Button>
        </Space>
      </div>

      <div className="file-list-content">
        {loading ? (
          <div className="file-list-loading">
            <Spin size="large" />
          </div>
        ) : files.length === 0 ? (
          <Empty
            description="No files found"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <Row gutter={[16, 16]}>
            {files.map((file) => (
              <Col xs={12} sm={8} md={6} key={file.path}>
                <Card
                  hoverable
                  className={`file-card ${selectedFile === file.path ? 'selected' : ''}`}
                  onClick={() => handleFileClick(file)}
                  size="small"
                >
                  <div className="file-card-content">
                    <div className="file-icon">
                      {file.type === 'folder' ? (
                        <FolderOutlined style={{ fontSize: 32, color: '#1890ff' }} />
                      ) : (
                        getFileIcon(file.name)
                      )}
                    </div>
                    <div className="file-info">
                      <Text ellipsis title={file.name}>
                        {file.name}
                      </Text>
                      {file.size && (
                        <Text type="secondary" style={{ fontSize: 12 }}>
                          {(file.size / 1024).toFixed(1)} KB
                        </Text>
                      )}
                    </div>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </div>
  );
};

export default FileList;
