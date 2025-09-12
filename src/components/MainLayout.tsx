import React, { useState } from 'react';
import { Layout, Menu, Button, Space, Typography } from 'antd';
import {
  FileTextOutlined,
  FolderOutlined,
  SearchOutlined,
  SettingOutlined,
  BulbOutlined,
  BulbFilled,
} from '@ant-design/icons';
import { useTheme } from '../hooks/useTheme';
import FolderSelector from './FolderSelector';
import SearchBar from './SearchBar';
import FileList from './FileList';
import FileEditor from './FileEditor';
import './MainLayout.css';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const MainLayout: React.FC = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [selectedFolder, setSelectedFolder] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [showNestedFolders, setShowNestedFolders] = useState<boolean>(true);

  const menuItems = [
    {
      key: 'files',
      icon: <FileTextOutlined />,
      label: 'Files',
    },
    {
      key: 'folders',
      icon: <FolderOutlined />,
      label: 'Folders',
    },
    {
      key: 'search',
      icon: <SearchOutlined />,
      label: 'Search',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  return (
    <Layout className="main-layout">
      <Sider width={250} className="sidebar">
        <div className="logo">
          <Title level={4} style={{ color: 'white', margin: 0, padding: '16px' }}>
            Document Manager
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['files']}
          items={menuItems}
          className="sidebar-menu"
        />
      </Sider>
      
      <Layout>
        <Header className="header">
          <div className="header-left">
            <FolderSelector
              selectedFolder={selectedFolder}
              onFolderSelect={setSelectedFolder}
            />
          </div>
          <div className="header-center">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>
          <div className="header-right">
            <Space>
              <Button
                type="text"
                icon={isDarkMode ? <BulbOutlined /> : <BulbFilled />}
                onClick={toggleTheme}
                title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              />
            </Space>
          </div>
        </Header>
        
        <Content className="content">
          <div className="content-container">
            <div className="file-panel">
              <FileList
                selectedFolder={selectedFolder}
                searchQuery={searchQuery}
                showNestedFolders={showNestedFolders}
                onFileSelect={setSelectedFile}
                selectedFile={selectedFile}
              />
            </div>
            <div className="editor-panel">
              <FileEditor
                selectedFile={selectedFile}
                onFileChange={setSelectedFile}
              />
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
