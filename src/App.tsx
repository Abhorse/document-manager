import React, { useState } from 'react';
import { ConfigProvider, theme, Layout, Typography, Button, Space, Input, Card, Row, Col, Checkbox, Empty, Spin, message, Progress } from 'antd';
import { FolderOpenOutlined, SearchOutlined, FileTextOutlined, PlusOutlined, BulbOutlined, BulbFilled, MenuOutlined, CloseOutlined } from '@ant-design/icons';
import { useTheme } from './hooks/useTheme';
import './App.css';

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;
const { TextArea } = Input;

const App: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [selectedFolder, setSelectedFolder] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [files, setFiles] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [showNested, setShowNested] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleSelectFolder = async () => {
    try {
      const result = await window.electronAPI.selectFolder();
      if (result && !result.canceled) {
        setSelectedFolder(result.filePaths[0]);
        loadFiles(result.filePaths[0]);
      }
    } catch (error) {
      console.error('Error selecting folder:', error);
      message.error('Failed to select folder');
    }
  };

  const loadFiles = async (folderPath: string) => {
    setLoading(true);
    try {
      const fileList = await window.electronAPI.getFiles(folderPath, showNested);
      setFiles(fileList);
    } catch (error) {
      console.error('Error loading files:', error);
      message.error('Failed to load files');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!selectedFolder || !searchQuery.trim()) {
      // If search is empty, reload all files
      if (selectedFolder) {
        loadFiles(selectedFolder);
      }
      return;
    }
    
    setSearching(true);
    try {
      const searchResults = await window.electronAPI.searchFiles(selectedFolder, searchQuery);
      setFiles(searchResults);
    } catch (error) {
      console.error('Error searching files:', error);
      message.error('Failed to search files');
    } finally {
      setSearching(false);
    }
  };

  const handleFileClick = async (file: any) => {
    if (file.type === 'file') {
      setSelectedFile(file.path);
      try {
        const content = await window.electronAPI.readFile(file.path);
        setFileContent(content);
      } catch (error) {
        console.error('Error reading file:', error);
        message.error('Failed to read file');
      }
    }
  };

  const handleSaveFile = async () => {
    if (!selectedFile) return;
    
    try {
      await window.electronAPI.writeFile(selectedFile, fileContent);
      message.success('File saved successfully');
    } catch (error) {
      console.error('Error saving file:', error);
      message.error('Failed to save file');
    }
  };

  const handleCreateFile = async () => {
    const fileName = prompt('Enter file name:');
    if (fileName && selectedFolder) {
      try {
        await window.electronAPI.createFile(selectedFolder, fileName);
        loadFiles(selectedFolder);
        message.success('File created successfully');
      } catch (error) {
        console.error('Error creating file:', error);
        message.error('Failed to create file');
      }
    }
  };

  const handleNestedToggle = (checked: boolean) => {
    setShowNested(checked);
    if (selectedFolder) {
      loadFiles(selectedFolder);
    }
  };

  const getFolderName = () => {
    if (!selectedFolder) return 'No folder selected';
    return selectedFolder.split(/[\\/]/).pop() || selectedFolder;
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Layout style={{ height: '100vh' }}>
        <Sider 
          width={250} 
          collapsed={sidebarCollapsed}
          style={{ background: '#001529' }}
          collapsedWidth={0}
          trigger={null}
        >
          <div style={{ padding: '16px', borderBottom: '1px solid #303030' }}>
            <Title level={4} style={{ color: 'white', margin: 0 }}>
              Document Manager
            </Title>
          </div>
          <div style={{ padding: '16px' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Button 
                type="primary" 
                icon={<FolderOpenOutlined />} 
                onClick={handleSelectFolder}
                block
              >
                Select Folder
              </Button>
              <Checkbox 
                checked={showNested}
                onChange={(e) => handleNestedToggle(e.target.checked)}
                style={{ color: 'white' }}
              >
                Show nested folders
              </Checkbox>
            </Space>
          </div>
        </Sider>

        <Layout>
          <Header style={{ 
            background: '#fff', 
            padding: '0 16px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            borderBottom: '1px solid #f0f0f0'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Button
                type="text"
                icon={sidebarCollapsed ? <MenuOutlined /> : <CloseOutlined />}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              />
              <div>
                <Text strong>Current Folder: </Text>
                <Text code>{getFolderName()}</Text>
              </div>
            </div>
            
            <Space.Compact style={{ width: '40%' }}>
              <Input
                placeholder="Search files..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                prefix={<SearchOutlined />}
                onPressEnter={handleSearch}
                style={{ flex: 1 }}
              />
              <Button 
                type="primary" 
                onClick={handleSearch}
                loading={searching}
              >
                Search
              </Button>
            </Space.Compact>
            
            <Space>
              <Button
                type="text"
                icon={isDarkMode ? <BulbOutlined /> : <BulbFilled />}
                onClick={toggleTheme}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              />
            </Space>
          </Header>

          <Content style={{ padding: '0', background: '#f5f5f5', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
            <div style={{ padding: '16px', height: '100%' }}>
              {/* Progress Bar */}
              {(loading || searching) && (
                <div style={{ marginBottom: '16px' }}>
                  <Progress 
                    percent={100} 
                    status="active" 
                    showInfo={false}
                    strokeColor="#1890ff"
                  />
                  <Text type="secondary" style={{ marginLeft: '8px' }}>
                    {searching ? 'Searching...' : 'Loading files...'}
                  </Text>
                </div>
              )}

              <div style={{ display: 'flex', height: 'calc(100% - 40px)', gap: '16px' }}>
                {/* File List Panel */}
                <div style={{ 
                  width: sidebarCollapsed ? '100%' : '50%', 
                  background: '#fff', 
                  borderRadius: '8px', 
                  padding: '16px', 
                  overflow: 'hidden',
                  transition: 'width 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <Title level={5} style={{ margin: 0 }}>
                      Files {selectedFolder && `(${files.length})`}
                    </Title>
                    <Button 
                      type="primary" 
                      icon={<PlusOutlined />} 
                      onClick={handleCreateFile}
                      disabled={!selectedFolder}
                      size="small"
                    >
                      New File
                    </Button>
                  </div>

                  <div style={{ height: 'calc(100% - 60px)', overflow: 'auto', overflowX: 'hidden' }}>
                    {!selectedFolder ? (
                      <Empty
                        description="Select a folder to view files"
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                      />
                    ) : loading ? (
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
                        <Spin size="large" />
                      </div>
                    ) : files.length === 0 ? (
                      <Empty
                        description={searchQuery ? "No files found matching your search" : "No files found"}
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                      />
                    ) : (
                      <Row gutter={[16, 16]}>
                        {files.map((file, index) => (
                          <Col xs={12} sm={8} md={6} key={index}>
                            <Card
                              hoverable
                              size="small"
                              onClick={() => handleFileClick(file)}
                              style={{ 
                                height: '120px',
                                cursor: 'pointer',
                                border: selectedFile === file.path ? '2px solid #1890ff' : '1px solid #d9d9d9'
                              }}
                            >
                              <div style={{ 
                                display: 'flex', 
                                flexDirection: 'column', 
                                alignItems: 'center', 
                                textAlign: 'center', 
                                height: '100%', 
                                justifyContent: 'center' 
                              }}>
                                <FileTextOutlined style={{ fontSize: 32, color: '#1890ff', marginBottom: '8px' }} />
                                <Text ellipsis title={file.name} style={{ display: 'block', margin: 0 }}>
                                  {file.name}
                                </Text>
                                {file.size && (
                                  <Text type="secondary" style={{ fontSize: 12, display: 'block', margin: 0 }}>
                                    {(file.size / 1024).toFixed(1)} KB
                                  </Text>
                                )}
                                {file.matchType && searchQuery && (
                                  <Text type="secondary" style={{ fontSize: 10, display: 'block', margin: 0, color: '#52c41a' }}>
                                    {file.matchType === 'both' ? 'Name & Content' : 
                                     file.matchType === 'name' ? 'Name Match' : 'Content Match'}
                                  </Text>
                                )}
                              </div>
                            </Card>
                          </Col>
                        ))}
                      </Row>
                    )}
                  </div>
                </div>

              {/* File Editor Panel */}
              {!sidebarCollapsed && (
                <div style={{ 
                  width: '50%', 
                  background: '#fff', 
                  borderRadius: '8px', 
                  padding: '16px', 
                  overflow: 'hidden',
                  transition: 'width 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <Space>
                      <FileTextOutlined />
                      <Title level={5} style={{ margin: 0 }}>
                        {selectedFile ? selectedFile.split(/[\\/]/).pop() : 'No file selected'}
                      </Title>
                    </Space>
                    {selectedFile && (
                      <Button type="primary" icon={<FileTextOutlined />} onClick={handleSaveFile}>
                        Save
                      </Button>
                    )}
                  </div>

                  <div style={{ height: 'calc(100% - 60px)' }}>
                    {!selectedFile ? (
                      <Empty
                        description="Select a file to edit"
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                      />
                    ) : (
                      <TextArea
                        value={fileContent}
                        onChange={(e) => setFileContent(e.target.value)}
                        placeholder="File content will appear here..."
                        style={{ 
                          width: '100%', 
                          height: '100%',
                          fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                          fontSize: 14,
                          lineHeight: 1.5,
                          border: 'none',
                          boxShadow: 'none',
                          resize: 'none'
                        }}
                      />
                    )}
                  </div>
                </div>
              )}
              </div>
            </div>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
};

export default App;