import React, { useState } from 'react';
import { ConfigProvider, theme, Layout, Typography, Button, Space, Input, Card, Row, Col, Checkbox, Empty, Spin, message, Progress, Tabs } from 'antd';
import { FolderOpenOutlined, SearchOutlined, FileTextOutlined, PlusOutlined, BulbOutlined, BulbFilled, MenuOutlined, CloseOutlined, UnorderedListOutlined, AppstoreOutlined, TableOutlined, BorderOutlined } from '@ant-design/icons';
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
  const [showNested, setShowNested] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('search');
  const [viewMode, setViewMode] = useState<'list' | 'small' | 'medium' | 'large'>('list');
  const [showPreview, setShowPreview] = useState(false);
  const [panelWidths, setPanelWidths] = useState({ list: 50, preview: 50 });
  const [isResizing, setIsResizing] = useState(false);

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
      setShowPreview(true);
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

  const handleFolderPathChange = (path: string) => {
    setSelectedFolder(path);
  };

  const handleFolderPathSubmit = () => {
    if (selectedFolder.trim()) {
      loadFiles(selectedFolder.trim());
    }
  };

  const getIconSize = () => {
    switch (viewMode) {
      case 'small': return 16;
      case 'medium': return 24;
      case 'large': return 32;
      case 'list': return 20;
      default: return 20;
    }
  };

  const getCardHeight = () => {
    switch (viewMode) {
      case 'small': return '60px';
      case 'medium': return '80px';
      case 'large': return '120px';
      case 'list': return '40px';
      default: return '40px';
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsResizing(true);
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing) return;
    
    const container = document.querySelector('.search-container') as HTMLElement;
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const mouseX = e.clientX - containerRect.left;
    const containerWidth = containerRect.width;
    
    const newListWidth = (mouseX / containerWidth) * 100;
    const newPreviewWidth = 100 - newListWidth;
    
    if (newListWidth >= 20 && newPreviewWidth >= 20) {
      setPanelWidths({ list: newListWidth, preview: newPreviewWidth });
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing]);


  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Layout style={{ height: '100vh', width: '100%', overflow: 'hidden' }}>
        <Sider 
          width={250} 
          collapsed={sidebarCollapsed}
          style={{ 
            background: '#001529',
            position: 'fixed',
            height: '100vh',
            left: 0,
            top: 0,
            zIndex: 1000,
            transition: 'width 0.3s ease'
          }}
          collapsedWidth={0}
          trigger={null}
        >
          <div style={{ padding: '16px', borderBottom: '1px solid #303030' }}>
            <Title level={4} style={{ color: 'white', margin: 0 }}>
              Document Management
            </Title>
          </div>
          
          {/* Tab Navigation */}
          <div style={{ padding: '16px 16px 0 16px' }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '4px',
              marginBottom: '16px'
            }}>
              <Button
                type={activeTab === 'search' ? 'primary' : 'text'}
                onClick={() => setActiveTab('search')}
                style={{ 
                  color: activeTab === 'search' ? '#fff' : '#fff',
                  background: activeTab === 'search' ? '#1890ff' : 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  height: '40px'
                }}
                block
              >
                <SearchOutlined style={{ marginRight: '8px' }} />
                Search
              </Button>
              <Button
                type={activeTab === 'settings' ? 'primary' : 'text'}
                onClick={() => setActiveTab('settings')}
                style={{ 
                  color: activeTab === 'settings' ? '#fff' : '#fff',
                  background: activeTab === 'settings' ? '#1890ff' : 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  height: '40px'
                }}
                block
              >
                <BulbOutlined style={{ marginRight: '8px' }} />
                Settings
              </Button>
            </div>
          </div>

          {/* Search Tab Content in Sidebar - Currently empty, can add future features */}
          {activeTab === 'search' && (
            <div style={{ padding: '0 16px 16px 16px' }}>
              {/* Empty for now - can add future search-related features */}
            </div>
          )}
        </Sider>

        <Layout style={{ 
          marginLeft: sidebarCollapsed ? 0 : 250, 
          transition: 'margin-left 0.3s ease',
          width: sidebarCollapsed ? '100%' : 'calc(100% - 250px)',
          maxWidth: sidebarCollapsed ? '100%' : 'calc(100% - 250px)',
          overflow: 'hidden'
        }}>
          <Header style={{ 
            background: '#fff', 
            padding: '0 16px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            borderBottom: '1px solid #f0f0f0',
            height: '64px',
            lineHeight: '64px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
              <Button
                type="text"
                icon={sidebarCollapsed ? <MenuOutlined /> : <CloseOutlined />}
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              />
              <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Text strong style={{ whiteSpace: 'nowrap' }}>Folder Path:</Text>
                <Space.Compact style={{ flex: 1, minWidth: 0 }}>
                  <Input
                    placeholder="Enter folder path or click search..."
                    value={selectedFolder}
                    onChange={(e) => handleFolderPathChange(e.target.value)}
                    onPressEnter={handleFolderPathSubmit}
                    style={{ flex: 1 }}
                  />
                  <Button
                    type="primary"
                    icon={<FolderOpenOutlined />}
                    onClick={handleSelectFolder}
                    title="Browse for folder"
                  />
                </Space.Compact>
                <Checkbox 
                  checked={showNested}
                  onChange={(e) => handleNestedToggle(e.target.checked)}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  Nested
                </Checkbox>
              </div>
            </div>
            
            <Space.Compact style={{ width: '300px' }}>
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
          </Header>

          <Content style={{ 
            padding: '8px', 
            background: '#f5f5f5', 
            height: 'calc(100vh - 64px)', 
            overflow: 'hidden',
            width: '100%',
            maxWidth: '100%'
          }}>
            {/* Progress Bar */}
            {(loading || searching) && (
              <div style={{ marginBottom: '8px' }}>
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

            {/* Tab Content */}
            {activeTab === 'search' && (
              <div 
                className="search-container"
                style={{ 
                  display: 'flex', 
                  height: 'calc(100% - 20px)', 
                  gap: showPreview ? '8px' : '0',
                  width: '100%',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  boxSizing: 'border-box'
                }}
              >
                {/* File List Panel */}
                <div style={{ 
                  width: showPreview ? `${panelWidths.list}%` : '100%',
                  minWidth: 0,
                  background: '#fff', 
                  borderRadius: '8px', 
                  padding: '12px', 
                  overflow: 'hidden',
                  boxSizing: 'border-box',
                  transition: showPreview ? 'none' : 'width 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <Title level={5} style={{ margin: 0 }}>
                      Files {selectedFolder && `(${files.length})`}
                    </Title>
                    <Space>
                      {/* View Mode Selector */}
                      <Space.Compact>
                        <Button
                          type={viewMode === 'list' ? 'primary' : 'default'}
                          icon={<UnorderedListOutlined />}
                          onClick={() => setViewMode('list')}
                          size="small"
                          title="List View"
                        />
                        <Button
                          type={viewMode === 'small' ? 'primary' : 'default'}
                          icon={<TableOutlined />}
                          onClick={() => setViewMode('small')}
                          size="small"
                          title="Small Icons"
                        />
                        <Button
                          type={viewMode === 'medium' ? 'primary' : 'default'}
                          icon={<AppstoreOutlined />}
                          onClick={() => setViewMode('medium')}
                          size="small"
                          title="Medium Icons"
                        />
                        <Button
                          type={viewMode === 'large' ? 'primary' : 'default'}
                          icon={<BorderOutlined />}
                          onClick={() => setViewMode('large')}
                          size="small"
                          title="Large Icons"
                        />
                      </Space.Compact>
                      <Button 
                        type="primary" 
                        icon={<PlusOutlined />} 
                        onClick={handleCreateFile}
                        disabled={!selectedFolder}
                        size="small"
                      >
                        New File
                      </Button>
                    </Space>
                  </div>

                  <div style={{ 
                    height: 'calc(100% - 60px)', 
                    overflow: 'auto', 
                    overflowX: 'hidden',
                    width: '100%'
                  }}>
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
                    ) : viewMode === 'list' ? (
                      // List View
                      <div style={{ width: '100%' }}>
                        {files.map((file, index) => (
                          <div
                            key={index}
                            onClick={() => handleFileClick(file)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '8px 12px',
                              cursor: 'pointer',
                              border: selectedFile === file.path ? '2px solid #1890ff' : '1px solid #f0f0f0',
                              borderRadius: '4px',
                              marginBottom: '4px',
                              background: selectedFile === file.path ? '#f6ffed' : '#fff',
                              height: getCardHeight()
                            }}
                          >
                            <FileTextOutlined 
                              style={{ 
                                fontSize: getIconSize(), 
                                color: '#1890ff', 
                                marginRight: '12px',
                                flexShrink: 0
                              }} 
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <Text ellipsis title={file.name} style={{ display: 'block', margin: 0, fontWeight: 500 }}>
                                {file.name}
                              </Text>
                              <div style={{ display: 'flex', gap: '16px', marginTop: '2px' }}>
                                {file.size && (
                                  <Text type="secondary" style={{ fontSize: 12 }}>
                                    {(file.size / 1024).toFixed(1)} KB
                                  </Text>
                                )}
                                {file.matchType && searchQuery && (
                                  <Text type="secondary" style={{ fontSize: 12, color: '#52c41a' }}>
                                    {file.matchType === 'both' ? 'Name & Content' : 
                                     file.matchType === 'name' ? 'Name Match' : 'Content Match'}
                                  </Text>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Icon Views (Small, Medium, Large)
                      <Row gutter={[16, 16]}>
                        {files.map((file, index) => (
                          <Col 
                            xs={viewMode === 'large' ? 12 : viewMode === 'medium' ? 8 : 12} 
                            sm={viewMode === 'large' ? 8 : viewMode === 'medium' ? 6 : 8} 
                            md={viewMode === 'large' ? 6 : viewMode === 'medium' ? 4 : 6} 
                            key={index}
                          >
                            <Card
                              hoverable
                              size="small"
                              onClick={() => handleFileClick(file)}
                              style={{ 
                                height: getCardHeight(),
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
                                <FileTextOutlined 
                                  style={{ 
                                    fontSize: getIconSize(), 
                                    color: '#1890ff', 
                                    marginBottom: viewMode === 'small' ? '4px' : '8px' 
                                  }} 
                                />
                                <Text 
                                  ellipsis 
                                  title={file.name} 
                                  style={{ 
                                    display: 'block', 
                                    margin: 0,
                                    fontSize: viewMode === 'small' ? 12 : 14
                                  }}
                                >
                                  {file.name}
                                </Text>
                                {file.size && viewMode !== 'small' && (
                                  <Text type="secondary" style={{ fontSize: 12, display: 'block', margin: 0 }}>
                                    {(file.size / 1024).toFixed(1)} KB
                                  </Text>
                                )}
                                {file.matchType && searchQuery && viewMode !== 'small' && (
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

                {/* Resize Handle */}
                {showPreview && (
                  <div
                    style={{
                      width: '8px',
                      background: '#f0f0f0',
                      cursor: 'col-resize',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      borderRadius: '4px',
                      transition: 'background 0.2s ease'
                    }}
                    onMouseDown={handleMouseDown}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#d9d9d9';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#f0f0f0';
                    }}
                  >
                    <div
                      style={{
                        width: '2px',
                        height: '40px',
                        background: '#999',
                        borderRadius: '1px'
                      }}
                    />
                  </div>
                )}

                {/* File Editor Panel */}
                {showPreview && (
                  <div style={{ 
                    width: `${panelWidths.preview}%`,
                    minWidth: 0,
                    background: '#fff', 
                    borderRadius: '8px', 
                    padding: '12px', 
                    overflow: 'hidden',
                    boxSizing: 'border-box'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <Space>
                        <FileTextOutlined />
                        <Title level={5} style={{ margin: 0 }}>
                          {selectedFile ? selectedFile.split(/[\\/]/).pop() : 'No file selected'}
                        </Title>
                      </Space>
                      <Space>
                        {selectedFile && (
                          <Button type="primary" icon={<FileTextOutlined />} onClick={handleSaveFile}>
                            Save
                          </Button>
                        )}
                        <Button 
                          type="text" 
                          icon={<CloseOutlined />} 
                          onClick={() => setShowPreview(false)}
                          title="Close Preview"
                        />
                      </Space>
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
            )}

            {/* Settings Tab Content */}
            {activeTab === 'settings' && (
              <div style={{ 
                background: '#fff', 
                borderRadius: '8px', 
                padding: '24px',
                height: 'calc(100% - 20px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}>
                <div>
                  <Title level={3} style={{ marginBottom: '24px' }}>
                    Settings
                  </Title>
                  <div style={{ marginBottom: '16px' }}>
                    <Text strong>Application Settings</Text>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <Text>Configure your Document Search application preferences.</Text>
                  </div>
                </div>
                
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ 
                    padding: '16px', 
                    background: '#f5f5f5', 
                    borderRadius: '6px',
                    border: '1px solid #d9d9d9'
                  }}>
                    <Text strong style={{ display: 'block', marginBottom: '8px' }}>
                      Theme
                    </Text>
                    <Button
                      type="text"
                      icon={isDarkMode ? <BulbOutlined /> : <BulbFilled />}
                      onClick={toggleTheme}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        padding: '8px 16px',
                        height: 'auto'
                      }}
                    >
                      {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Content>
          </Layout>
        </Layout>
      </ConfigProvider>
    );
  };

export default App;