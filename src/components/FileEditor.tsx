import React, { useState, useEffect } from 'react';
import { Card, Button, Space, Typography, message, Empty, Input } from 'antd';
import { SaveOutlined, FileTextOutlined } from '@ant-design/icons';
import './FileEditor.css';

const { Title, Text } = Typography;
const { TextArea } = Input;

interface FileEditorProps {
  selectedFile: string | null;
  onFileChange: (filePath: string | null) => void;
}

const FileEditor: React.FC<FileEditorProps> = ({
  selectedFile,
  onFileChange,
}) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (selectedFile) {
      loadFileContent();
    } else {
      setContent('');
      setHasChanges(false);
    }
  }, [selectedFile]);

  const loadFileContent = async () => {
    if (!selectedFile) return;
    
    setLoading(true);
    try {
      const fileContent = await window.electronAPI.readFile(selectedFile);
      setContent(fileContent);
      setHasChanges(false);
    } catch (error) {
      console.error('Error loading file:', error);
      message.error('Failed to load file');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!selectedFile) return;
    
    setSaving(true);
    try {
      await window.electronAPI.writeFile(selectedFile, content);
      setHasChanges(false);
      message.success('File saved successfully');
    } catch (error) {
      console.error('Error saving file:', error);
      message.error('Failed to save file');
    } finally {
      setSaving(false);
    }
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setHasChanges(true);
  };

  const getFileName = () => {
    if (!selectedFile) return '';
    return selectedFile.split(/[\\/]/).pop() || '';
  };

  if (!selectedFile) {
    return (
      <div className="file-editor-empty">
        <Empty
          description="Select a file to edit"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    );
  }

  return (
    <div className="file-editor">
      <div className="file-editor-header">
        <Space>
          <FileTextOutlined />
          <Title level={5} style={{ margin: 0 }}>
            {getFileName()}
          </Title>
          {hasChanges && (
            <Text type="warning">(Unsaved changes)</Text>
          )}
        </Space>
        <Button
          type="primary"
          icon={<SaveOutlined />}
          onClick={handleSave}
          loading={saving}
          disabled={!hasChanges}
        >
          Save
        </Button>
      </div>

      <div className="file-editor-content">
        <TextArea
          value={content}
          onChange={handleContentChange}
          placeholder="File content will appear here..."
          autoSize={{ minRows: 20, maxRows: 50 }}
          style={{ 
            width: '100%', 
            height: '100%',
            fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
            fontSize: 14,
            lineHeight: 1.5,
          }}
        />
      </div>
    </div>
  );
};

export default FileEditor;
