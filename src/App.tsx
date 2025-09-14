import React, { useState, useEffect } from 'react';
import { ConfigProvider, theme, Layout, Typography, Button, Space, Input, Card, Row, Col, Checkbox, Empty, Spin, message, Progress, Tabs } from 'antd';
import { FolderOpenOutlined, SearchOutlined, FileTextOutlined, PlusOutlined, BulbOutlined, BulbFilled, MenuOutlined, CloseOutlined, UnorderedListOutlined, AppstoreOutlined, TableOutlined, BorderOutlined, ExpandOutlined, CompressOutlined } from '@ant-design/icons';
import { useTheme } from './hooks/useTheme';
import AppIcon from './components/AppIcon';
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
  const [searchMatches, setSearchMatches] = useState<any[]>([]);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [highlightedText, setHighlightedText] = useState('');
  const [inFileSearchVisible, setInFileSearchVisible] = useState(false);
  const [inFileSearchQuery, setInFileSearchQuery] = useState('');
  const [inFileMatches, setInFileMatches] = useState<any[]>([]);
  const [currentInFileMatchIndex, setCurrentInFileMatchIndex] = useState(0);
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [isNewFile, setIsNewFile] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [fileEncoding, setFileEncoding] = useState('utf-8');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  const [wordCount, setWordCount] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchMode, setSearchMode] = useState<'exact' | 'substring' | 'partial'>('substring');
  const [caseSensitive, setCaseSensitive] = useState(false);
  
  // Theme management
  const [currentTheme, setCurrentTheme] = useState(() => {
    const savedTheme = localStorage.getItem('documentManagerTheme');
    return savedTheme || 'light';
  });
  const [customColors, setCustomColors] = useState(() => {
    const savedColors = localStorage.getItem('documentManagerCustomColors');
    if (savedColors) {
      try {
        return JSON.parse(savedColors);
      } catch (e) {
        console.error('Failed to parse saved custom colors:', e);
      }
    }
    return {
      primary: '#1890ff',
      secondary: '#f0f0f0',
      background: '#ffffff',
      surface: '#fafafa',
      text: '#000000',
      textSecondary: '#666666',
      border: '#d9d9d9',
      sidebar: '#001529',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#000000',
      editorLineNumbers: '#999999',
      editorSelection: '#1890ff20',
      editorCursor: '#1890ff'
    };
  });

  // Theme definitions
  const themes = {
    light: {
      primary: '#1890ff',
      secondary: '#f0f0f0',
      background: '#ffffff',
      surface: '#fafafa',
      text: '#000000',
      textSecondary: '#666666',
      border: '#d9d9d9',
      sidebar: '#001529',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#000000',
      editorLineNumbers: '#999999',
      editorSelection: '#1890ff20',
      editorCursor: '#1890ff'
    },
    dark: {
      primary: '#1890ff',
      secondary: '#1f1f1f',
      background: '#141414',
      surface: '#1f1f1f',
      text: '#ffffff',
      textSecondary: '#a6a6a6',
      border: '#303030',
      sidebar: '#000000',
      sidebarText: '#ffffff',
      editor: '#1e1e1e',
      editorText: '#d4d4d4',
      editorLineNumbers: '#858585',
      editorSelection: '#264f78',
      editorCursor: '#aeafad'
    },
    grey: {
      primary: '#52c41a',
      secondary: '#f5f5f5',
      background: '#f0f0f0',
      surface: '#ffffff',
      text: '#262626',
      textSecondary: '#8c8c8c',
      border: '#d9d9d9',
      sidebar: '#434343',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#262626',
      editorLineNumbers: '#8c8c8c',
      editorSelection: '#52c41a20',
      editorCursor: '#52c41a'
    },
    blue: {
      primary: '#1890ff',
      secondary: '#e6f7ff',
      background: '#f0f9ff',
      surface: '#ffffff',
      text: '#003a8c',
      textSecondary: '#597ef7',
      border: '#91d5ff',
      sidebar: '#003a8c',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#003a8c',
      editorLineNumbers: '#91d5ff',
      editorSelection: '#1890ff20',
      editorCursor: '#1890ff'
    },
    green: {
      primary: '#52c41a',
      secondary: '#f6ffed',
      background: '#f6ffed',
      surface: '#ffffff',
      text: '#135200',
      textSecondary: '#73d13d',
      border: '#b7eb8f',
      sidebar: '#135200',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#135200',
      editorLineNumbers: '#b7eb8f',
      editorSelection: '#52c41a20',
      editorCursor: '#52c41a'
    },
    purple: {
      primary: '#722ed1',
      secondary: '#f9f0ff',
      background: '#f9f0ff',
      surface: '#ffffff',
      text: '#531dab',
      textSecondary: '#9254de',
      border: '#d3adf7',
      sidebar: '#531dab',
      sidebarText: '#ffffff',
      editor: '#ffffff',
      editorText: '#531dab',
      editorLineNumbers: '#d3adf7',
      editorSelection: '#722ed120',
      editorCursor: '#722ed1'
    }
  };

  // Get current theme colors
  const getThemeColors = () => {
    if (currentTheme === 'custom') {
      return customColors;
    }
    return themes[currentTheme as keyof typeof themes] || themes.light;
  };

  const themeColors = getThemeColors();

  // Theme change handler
  const handleThemeChange = (theme: string) => {
    setCurrentTheme(theme);
    localStorage.setItem('documentManagerTheme', theme);
    if (theme !== 'custom') {
      const newColors = themes[theme as keyof typeof themes];
      setCustomColors(newColors);
      localStorage.setItem('documentManagerCustomColors', JSON.stringify(newColors));
    }
  };

  // Custom color change handler
  const handleCustomColorChange = (colorKey: string, value: string) => {
    const newColors = {
      ...customColors,
      [colorKey]: value
    };
    setCustomColors(newColors);
    localStorage.setItem('documentManagerCustomColors', JSON.stringify(newColors));
  };

  // Calculate word count
  const calculateWordCount = (text: string) => {
    if (!text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  // Advanced match percentage calculation
  const calculateAdvancedMatchPercentage = (file: any, query: string) => {
    if (!query.trim()) return 0;
    
    const queryLower = caseSensitive ? query : query.toLowerCase();
    const fileName = caseSensitive ? file.name : file.name.toLowerCase();
    const fileContent = file.content ? (caseSensitive ? file.content : file.content.toLowerCase()) : '';
    
    let matchPercentage = 0;
    
    switch (searchMode) {
      case 'exact':
        // Exact match: 100% if exact string found, 0% otherwise
        if (fileName.includes(queryLower) || fileContent.includes(queryLower)) {
          matchPercentage = 100;
        }
        break;
        
      case 'substring':
        // Substring match: percentage based on how much of the query is found
        const nameMatch = fileName.includes(queryLower);
        const contentMatch = fileContent.includes(queryLower);
        
        if (nameMatch || contentMatch) {
          matchPercentage = 100;
        }
        break;
        
      case 'partial':
        // Partial match: percentage based on character overlap
        const queryLength = queryLower.length;
        let maxMatch = 0;
        
        // Check filename
        if (fileName.length >= queryLength) {
          for (let i = 0; i <= fileName.length - queryLength; i++) {
            const substring = fileName.substring(i, i + queryLength);
            let matchCount = 0;
            for (let j = 0; j < queryLength; j++) {
              if (substring[j] === queryLower[j]) {
                matchCount++;
              }
            }
            maxMatch = Math.max(maxMatch, (matchCount / queryLength) * 100);
          }
        }
        
        // Check file content
        if (fileContent.length >= queryLength) {
          for (let i = 0; i <= fileContent.length - queryLength; i++) {
            const substring = fileContent.substring(i, i + queryLength);
            let matchCount = 0;
            for (let j = 0; j < queryLength; j++) {
              if (substring[j] === queryLower[j]) {
                matchCount++;
              }
            }
            maxMatch = Math.max(maxMatch, (matchCount / queryLength) * 100);
          }
        }
        
        matchPercentage = Math.round(maxMatch);
        break;
    }
    
    return matchPercentage;
  };

  // Update cursor position and word count
  const updateEditorStats = (text: string, cursorPos?: number) => {
    const lines = text.split('\n');
    const currentLine = lines.length;
    
    let currentColumn = 1;
    if (cursorPos !== undefined) {
      // Calculate column based on cursor position
      let charCount = 0;
      for (let i = 0; i < lines.length; i++) {
        if (charCount + lines[i].length >= cursorPos) {
          currentColumn = cursorPos - charCount + 1;
          break;
        }
        charCount += lines[i].length + 1; // +1 for newline
      }
    } else {
      currentColumn = lines[lines.length - 1].length + 1;
    }
    
    setCursorPosition({ line: currentLine, column: currentColumn });
    setWordCount(calculateWordCount(text));
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        if (isNewFile) {
          handleSaveNewFile();
        } else if (selectedFile) {
          handleSaveFile();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isNewFile, selectedFile, fileContent, newFileName, selectedFolder]);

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
      // Get all files first
      const allFiles = await window.electronAPI.getFiles(selectedFolder, showNested);
      
      // Add content to files for percentage calculation
      const filesWithContent = await Promise.all(
        allFiles.map(async (file: any) => {
          if (file.type === 'file') {
            try {
              const content = await window.electronAPI.readFile(file.path);
              return { ...file, content };
            } catch (error) {
              return file;
            }
          }
          return file;
        })
      );
      
      // Filter files based on search mode
      const searchResults = filesWithContent.filter(file => {
        if (file.type !== 'file') return false;
        
        const queryLower = caseSensitive ? searchQuery : searchQuery.toLowerCase();
        const fileName = caseSensitive ? file.name : file.name.toLowerCase();
        const fileContent = file.content ? (caseSensitive ? file.content : file.content.toLowerCase()) : '';
        
        switch (searchMode) {
          case 'exact':
            return fileName === queryLower || fileContent === queryLower;
          case 'substring':
            return fileName.includes(queryLower) || fileContent.includes(queryLower);
          case 'partial':
            // For partial match, we'll use the percentage calculation
            return calculateAdvancedMatchPercentage(file, searchQuery) > 0;
          default:
            return fileName.includes(queryLower) || fileContent.includes(queryLower);
        }
      });
      
      // Add match percentage to each result
      const resultsWithPercentage = searchResults.map(file => {
        const matchPercentage = calculateAdvancedMatchPercentage(file, searchQuery);
        console.log(`File: ${file.name}, Match Percentage: ${matchPercentage}, Search Mode: ${searchMode}`);
        return {
          ...file,
          matchPercentage,
          matchType: file.matchType || (file.name.toLowerCase().includes(searchQuery.toLowerCase()) ? 'name' : 'content')
        };
      });
      
      // Sort by match percentage (highest first)
      resultsWithPercentage.sort((a, b) => b.matchPercentage - a.matchPercentage);
      
      setFiles(resultsWithPercentage);
    } catch (error) {
      console.error('Error searching files:', error);
      message.error('Failed to search files');
    } finally {
      setSearching(false);
    }
  };

  const handleFileClick = async (file: any) => {
    if (file.type === 'file') {
      // Check if there are unsaved changes and ask user
      if (hasUnsavedChanges) {
        const shouldSave = window.confirm('You have unsaved changes. Do you want to save before opening another file?');
        if (shouldSave) {
          if (isNewFile) {
            await handleSaveNewFile();
          } else if (selectedFile) {
            await handleSaveFile();
          }
        }
      }
      
      setSelectedFile(file.path);
      setIsNewFile(false);
      setNewFileName('');
      setShowPreview(true);
      try {
        const content = await window.electronAPI.readFile(file.path);
        setFileContent(content);
        
        // Find matches if there's a search query
        if (searchQuery.trim()) {
          const matches = findTextMatches(content, searchQuery);
          setSearchMatches(matches);
          setCurrentMatchIndex(0);
          
          // Auto-scroll to first match
          if (matches.length > 0) {
            setTimeout(() => {
              const textarea = document.querySelector('.file-content-textarea') as HTMLTextAreaElement;
              if (textarea) {
                const match = matches[0];
                textarea.focus();
                textarea.setSelectionRange(match.start, match.end);
                textarea.scrollTop = 0;
              }
            }, 100);
          }
        } else {
          setSearchMatches([]);
          setCurrentMatchIndex(0);
        }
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
      setHasUnsavedChanges(false);
      message.success('File saved successfully');
    } catch (error) {
      console.error('Error saving file:', error);
      message.error('Failed to save file');
    }
  };

  const handleCreateFile = () => {
    if (!selectedFolder) {
      message.warning('Please select a folder first');
      return;
    }
    
    // Check if there are unsaved changes and ask user
    if (hasUnsavedChanges) {
      const shouldSave = window.confirm('You have unsaved changes. Do you want to save before creating a new file?');
      if (shouldSave) {
        if (isNewFile) {
          handleSaveNewFile();
        } else if (selectedFile) {
          handleSaveFile();
        }
      }
    }
    
    setIsCreatingFile(true);
    setNewFileName(''); // Allow empty name for temp files
    setFileContent('');
    setIsNewFile(true);
    setShowPreview(true);
    setHasUnsavedChanges(false);
    setSelectedFile(null);
  };

  const handleSaveNewFile = async () => {
    if (!newFileName.trim()) {
      message.error('Please enter a file name');
      return;
    }
    
    if (!selectedFolder) {
      message.error('No folder selected');
      return;
    }
    
    try {
      const fullPath = `${selectedFolder}/${newFileName}`;
      await window.electronAPI.writeFile(fullPath, fileContent);
      setIsNewFile(false);
      setHasUnsavedChanges(false);
      setSelectedFile(fullPath);
      loadFiles(selectedFolder);
      message.success('File saved successfully');
    } catch (error) {
      console.error('Error saving file:', error);
      message.error('Failed to save file');
    }
  };

  const handleNestedToggle = (checked: boolean) => {
    setShowNested(checked);
    if (selectedFolder) {
      loadFiles(selectedFolder);
    }
  };

  const handleClearAll = () => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to clear everything?');
      if (!confirmed) return;
    }
    
    setSelectedFolder('');
    setFiles([]);
    setSelectedFile(null);
    setFileContent('');
    setSearchQuery('');
    setShowPreview(false);
    setIsNewFile(false);
    setHasUnsavedChanges(false);
    setNewFileName('');
    setSearchMatches([]);
    setCurrentMatchIndex(0);
    setHighlightedText('');
    setInFileSearchVisible(false);
    setInFileSearchQuery('');
    setInFileMatches([]);
    setCurrentInFileMatchIndex(0);
    setWordCount(0);
    setCursorPosition({ line: 1, column: 1 });
    setIsFullscreen(false);
    message.success('Cleared all data');
  };

  const handleFolderPathChange = (path: string) => {
    setSelectedFolder(path);
  };

  const handleFolderPathSubmit = () => {
    if (selectedFolder.trim()) {
      loadFiles(selectedFolder.trim());
    } else {
      message.warning('Please enter a valid folder path');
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

  const calculateMatchPercentage = (file: any, query: string) => {
    if (!query.trim()) return 0;
    
    const queryLower = query.toLowerCase();
    const fileName = file.name.toLowerCase();
    const fileContent = file.content ? file.content.toLowerCase() : '';
    
    let totalMatches = 0;
    let totalLength = fileName.length + fileContent.length;
    
    if (totalLength === 0) return 0;
    
    // Count matches in filename
    const nameMatches = (fileName.match(new RegExp(queryLower, 'g')) || []).length;
    totalMatches += nameMatches;
    
    // Count matches in content
    const contentMatches = (fileContent.match(new RegExp(queryLower, 'g')) || []).length;
    totalMatches += contentMatches;
    
    // Calculate percentage based on match density
    const matchDensity = (totalMatches * query.length) / totalLength;
    const percentage = Math.min(Math.round(matchDensity * 100), 100);
    
    return percentage;
  };

  const findTextMatches = (text: string, query: string) => {
    if (!query.trim()) return [];
    
    const matches = [];
    const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    let match;
    
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
        text: match[0]
      });
    }
    
    return matches;
  };

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, `<mark style="background-color: ${themeColors.primary}40; padding: 2px 4px; border-radius: 3px;">$1</mark>`);
  };

  const navigateToMatch = (direction: 'next' | 'previous') => {
    if (searchMatches.length === 0) return;
    
    let newIndex = currentMatchIndex;
    if (direction === 'next') {
      newIndex = (currentMatchIndex + 1) % searchMatches.length;
    } else {
      newIndex = currentMatchIndex === 0 ? searchMatches.length - 1 : currentMatchIndex - 1;
    }
    
    setCurrentMatchIndex(newIndex);
    
    // Scroll to the match
    const match = searchMatches[newIndex];
    if (match) {
      const textarea = document.querySelector('.file-content-textarea') as HTMLTextAreaElement;
      if (textarea) {
        const lines = textarea.value.split('\n');
        let charCount = 0;
        let lineIndex = 0;
        
        for (let i = 0; i < lines.length; i++) {
          if (charCount + lines[i].length >= match.start) {
            lineIndex = i;
            break;
          }
          charCount += lines[i].length + 1; // +1 for newline
        }
        
        textarea.focus();
        textarea.setSelectionRange(match.start, match.end);
        textarea.scrollTop = lineIndex * 20; // Approximate line height
      }
    }
  };

  const handleInFileSearch = (query: string) => {
    if (!query.trim()) {
      setInFileMatches([]);
      setCurrentInFileMatchIndex(0);
      return;
    }
    
    const matches = findTextMatches(fileContent, query);
    setInFileMatches(matches);
    setCurrentInFileMatchIndex(0);
    
    if (matches.length > 0) {
      navigateToInFileMatch(0);
    }
  };

  const navigateToInFileMatch = (index: number) => {
    if (inFileMatches.length === 0) return;
    
    setCurrentInFileMatchIndex(index);
    const match = inFileMatches[index];
    
    const textarea = document.querySelector('.file-content-textarea') as HTMLTextAreaElement;
    if (textarea && match) {
      const lines = textarea.value.split('\n');
      let charCount = 0;
      let lineIndex = 0;
      
      for (let i = 0; i < lines.length; i++) {
        if (charCount + lines[i].length >= match.start) {
          lineIndex = i;
          break;
        }
        charCount += lines[i].length + 1; // +1 for newline
      }
      
      textarea.focus();
      textarea.setSelectionRange(match.start, match.end);
      textarea.scrollTop = lineIndex * 20; // Approximate line height
    }
  };

  const navigateInFileMatch = (direction: 'next' | 'previous') => {
    if (inFileMatches.length === 0) return;
    
    let newIndex = currentInFileMatchIndex;
    if (direction === 'next') {
      newIndex = (currentInFileMatchIndex + 1) % inFileMatches.length;
    } else {
      newIndex = currentInFileMatchIndex === 0 ? inFileMatches.length - 1 : currentInFileMatchIndex - 1;
    }
    
    navigateToInFileMatch(newIndex);
  };

  // Handle Ctrl+F for in-file search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'f' && showPreview && selectedFile) {
        e.preventDefault();
        setInFileSearchVisible(true);
        setTimeout(() => {
          const input = document.querySelector('.in-file-search-input') as HTMLInputElement;
          if (input) input.focus();
        }, 100);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showPreview, selectedFile]);


  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
      }}
    >
      <Layout style={{ 
        height: '100vh', 
        width: '100vw', 
        overflow: 'hidden',
        backgroundColor: themeColors.background,
        margin: 0,
        padding: 0,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0
      }}>
        {/* Floating toggle button when sidebar is collapsed */}
        {sidebarCollapsed && (
          <Button
            type="primary"
            icon={<MenuOutlined />}
            onClick={() => setSidebarCollapsed(false)}
            style={{
              position: 'fixed',
              left: '16px',
              top: '16px',
              zIndex: 1001,
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
            }}
            title="Show Sidebar"
          />
        )}
        
        <Sider 
          width={250} 
          collapsed={sidebarCollapsed}
          style={{ 
            background: themeColors.sidebar,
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
          <div style={{ 
            padding: '12px 16px', 
            borderBottom: `1px solid ${themeColors.border}`, 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
              <AppIcon size={32} style={{ color: themeColors.sidebarText, flexShrink: 0 }} />
              <Title level={5} style={{ 
                color: themeColors.sidebarText, 
                margin: 0, 
                fontSize: '16px', 
                lineHeight: '1.2', 
                whiteSpace: 'nowrap', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis' 
              }}>
                Document Management
              </Title>
            </div>
            <Button
              type="text"
              icon={sidebarCollapsed ? <MenuOutlined /> : <CloseOutlined />}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              style={{ color: themeColors.sidebarText }}
              title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            />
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
                  color: activeTab === 'search' ? '#fff' : themeColors.sidebarText,
                  background: activeTab === 'search' ? themeColors.primary : 'transparent',
                  border: 'none',
                  textAlign: 'left',
                  justifyContent: 'flex-start',
                  height: '40px'
                }}
                block
              >
                <AppIcon size={16} style={{ marginRight: '8px', color: activeTab === 'search' ? '#fff' : themeColors.sidebarText }} />
                Search
              </Button>
              <Button
                type={activeTab === 'settings' ? 'primary' : 'text'}
                onClick={() => setActiveTab('settings')}
                style={{ 
                  color: activeTab === 'settings' ? '#fff' : themeColors.sidebarText,
                  background: activeTab === 'settings' ? themeColors.primary : 'transparent',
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
          overflow: 'hidden',
          backgroundColor: themeColors.background,
          height: '100vh',
          position: 'relative'
        }}>
          <Header style={{ 
            background: themeColors.surface, 
            padding: '0 16px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            borderBottom: `1px solid ${themeColors.border}`,
            height: '64px',
            lineHeight: '64px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1 }}>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Text strong style={{ whiteSpace: 'nowrap', color: themeColors.text }}>Folder Path:</Text>
                <Space.Compact style={{ flex: 1, minWidth: 0 }}>
                  <Input
                    placeholder="Enter folder path or click search..."
                    value={selectedFolder}
                    onChange={(e) => handleFolderPathChange(e.target.value)}
                    onPressEnter={handleFolderPathSubmit}
                    style={{ 
                      flex: 1,
                      backgroundColor: themeColors.surface,
                      borderColor: themeColors.border,
                      color: themeColors.text
                    }}
                  />
                  <Button
                    type="primary"
                    icon={<FolderOpenOutlined />}
                    onClick={handleSelectFolder}
                    title="Browse for folder"
                    style={{ backgroundColor: themeColors.primary, borderColor: themeColors.primary }}
                  />
                </Space.Compact>
                <Checkbox 
                  checked={showNested}
                  onChange={(e) => handleNestedToggle(e.target.checked)}
                  style={{ 
                    whiteSpace: 'nowrap',
                    color: themeColors.text
                  }}
                >
                  <span style={{ color: themeColors.text }}>Nested</span>
                </Checkbox>
              </div>
            </div>
            
            <Button 
              type="default" 
              onClick={handleClearAll}
              style={{ 
                marginLeft: '8px',
                backgroundColor: themeColors.primary,
                borderColor: themeColors.primary,
                color: '#fff'
              }}
              title="Clear all data"
            >
              Clear All
            </Button>
          </Header>

          <Content style={{ 
            padding: '8px', 
            background: themeColors.background, 
            height: 'calc(100vh - 64px)', 
            overflow: 'hidden',
            width: '100%',
            maxWidth: '100%',
            margin: 0,
            boxSizing: 'border-box'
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
                  gap: showPreview && !isFullscreen ? '8px' : '0',
                  width: '100%',
                  maxWidth: '100%',
                  overflow: 'hidden',
                  boxSizing: 'border-box',
                  margin: 0,
                  padding: 0
                }}
              >
                {/* File List Panel */}
                {!isFullscreen && (
                  <div 
                    key={selectedFolder || 'empty'}
                    style={{ 
                      width: showPreview ? `${panelWidths.list}%` : '100%',
                      minWidth: 0,
                      background: themeColors.surface, 
                      borderRadius: '8px', 
                      padding: '12px', 
                      overflow: 'hidden',
                      boxSizing: 'border-box',
                      transition: showPreview ? 'none' : 'width 0.3s ease',
                      height: '100%',
                      maxHeight: '100%'
                    }}>
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <Title level={5} style={{ margin: 0, color: themeColors.text }}>
                        Files {selectedFolder && `(${files.filter(file => file.type === 'file').length})`}
                      </Title>
                    </div>
                    
                    {/* Advanced Search Options */}
                    <div style={{ 
                      background: themeColors.surface, 
                      padding: '12px', 
                      borderRadius: '6px', 
                      border: `1px solid ${themeColors.border}`,
                      marginBottom: '12px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Text strong style={{ fontSize: '14px', color: themeColors.text }}>Search Options:</Text>
                        <Space.Compact>
                          <Button 
                            type={searchMode === 'exact' ? 'primary' : 'default'}
                            size="small"
                            onClick={() => setSearchMode('exact')}
                            style={searchMode === 'exact' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                          >
                            Exact
                          </Button>
                          <Button 
                            type={searchMode === 'substring' ? 'primary' : 'default'}
                            size="small"
                            onClick={() => setSearchMode('substring')}
                            style={searchMode === 'substring' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                          >
                            Substring
                          </Button>
                          <Button 
                            type={searchMode === 'partial' ? 'primary' : 'default'}
                            size="small"
                            onClick={() => setSearchMode('partial')}
                            style={searchMode === 'partial' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                          >
                            Partial
                          </Button>
                        </Space.Compact>
                        <Checkbox 
                          checked={caseSensitive}
                          onChange={(e) => setCaseSensitive(e.target.checked)}
                          style={{ color: themeColors.text }}
                        >
                          <span style={{ color: themeColors.text }}>Case Sensitive</span>
                        </Checkbox>
                      </div>
                      
                      <Space.Compact style={{ width: '100%' }}>
                        <Input
                          placeholder="Search files..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          prefix={<SearchOutlined />}
                          onPressEnter={handleSearch}
                          style={{ 
                            flex: 1,
                            backgroundColor: themeColors.surface,
                            borderColor: themeColors.border,
                            color: themeColors.text
                          }}
                        />
                        <Button 
                          type="primary" 
                          onClick={handleSearch}
                          loading={searching}
                          style={{ backgroundColor: themeColors.primary, borderColor: themeColors.primary }}
                        >
                          Search
                        </Button>
                      </Space.Compact>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <Space>
                      {/* View Mode Selector */}
                      <Space.Compact>
                        <Button
                          type={viewMode === 'list' ? 'primary' : 'default'}
                          icon={<UnorderedListOutlined />}
                          onClick={() => setViewMode('list')}
                          size="small"
                          title="List View"
                          style={viewMode === 'list' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                        />
                        <Button
                          type={viewMode === 'small' ? 'primary' : 'default'}
                          icon={<TableOutlined />}
                          onClick={() => setViewMode('small')}
                          size="small"
                          title="Small Icons"
                          style={viewMode === 'small' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                        />
                        <Button
                          type={viewMode === 'medium' ? 'primary' : 'default'}
                          icon={<AppstoreOutlined />}
                          onClick={() => setViewMode('medium')}
                          size="small"
                          title="Medium Icons"
                          style={viewMode === 'medium' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                        />
                        <Button
                          type={viewMode === 'large' ? 'primary' : 'default'}
                          icon={<BorderOutlined />}
                          onClick={() => setViewMode('large')}
                          size="small"
                          title="Large Icons"
                          style={viewMode === 'large' ? { backgroundColor: themeColors.primary, borderColor: themeColors.primary } : {}}
                        />
                      </Space.Compact>
                      <Button
                        type="primary"
                        icon={<PlusOutlined />} 
                        onClick={handleCreateFile}
                        disabled={!selectedFolder}
                        size="small"
                        style={{ backgroundColor: themeColors.primary, borderColor: themeColors.primary }}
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
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                        description={
                          <span style={{ color: themeColors.text }}>
                            Select a folder to view files
                          </span>
                        }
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
                        {files.filter(file => file.type === 'file').map((file, index) => (
                          <div
                            key={index}
                            onClick={() => handleFileClick(file)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              padding: '8px 12px',
                              cursor: 'pointer',
                              border: selectedFile === file.path ? `2px solid ${themeColors.primary}` : `1px solid ${themeColors.border}`,
                              borderRadius: '4px',
                              marginBottom: '4px',
                              background: selectedFile === file.path ? themeColors.primary + '20' : themeColors.surface,
                              height: getCardHeight()
                            }}
                          >
                            <FileTextOutlined 
                              style={{ 
                                fontSize: getIconSize(), 
                                color: themeColors.primary, 
                                marginRight: '12px',
                                flexShrink: 0
                              }} 
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <Text ellipsis title={file.name} style={{ display: 'block', margin: 0, fontWeight: 500, color: themeColors.text }}>
                                {file.name}
                              </Text>
                              <div style={{ display: 'flex', gap: '16px', marginTop: '2px' }}>
                                {file.size && (
                                  <Text type="secondary" style={{ fontSize: 12, color: themeColors.textSecondary }}>
                                    {(file.size / 1024).toFixed(1)} KB
                                  </Text>
                                )}
                                {searchQuery && (
                                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <Text type="secondary" style={{ fontSize: 12, color: themeColors.primary }}>
                                      {file.matchType === 'both' ? 'Name & Content' : 
                                       file.matchType === 'name' ? 'Name Match' : 'Content Match'}
                                    </Text>
                                    <Text type="secondary" style={{ fontSize: 12, color: themeColors.primary, fontWeight: 500 }}>
                                      {file.matchPercentage || calculateAdvancedMatchPercentage(file, searchQuery)}% match
                                    </Text>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      // Icon Views (Small, Medium, Large)
                      <Row gutter={[16, 16]}>
                        {files.filter(file => file.type === 'file').map((file, index) => (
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
                                border: selectedFile === file.path ? `2px solid ${themeColors.primary}` : `1px solid ${themeColors.border}`,
                                backgroundColor: selectedFile === file.path ? themeColors.primary + '20' : themeColors.surface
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
                                    color: themeColors.primary, 
                                    marginBottom: viewMode === 'small' ? '4px' : '8px' 
                                  }} 
                                />
                                <Text 
                                  ellipsis 
                                  title={file.name} 
                                  style={{ 
                                    display: 'block', 
                                    margin: 0,
                                    fontSize: viewMode === 'small' ? 12 : 14,
                                    color: themeColors.text
                                  }}
                                >
                                  {file.name}
                                </Text>
                                {file.size && viewMode !== 'small' && (
                                  <Text type="secondary" style={{ fontSize: 12, display: 'block', margin: 0, color: themeColors.textSecondary }}>
                                    {(file.size / 1024).toFixed(1)} KB
                                  </Text>
                                )}
                            {searchQuery && viewMode !== 'small' && (
                              <div style={{ textAlign: 'center' }}>
                                <Text type="secondary" style={{ fontSize: 10, display: 'block', margin: 0, color: themeColors.primary }}>
                                  {file.matchType === 'both' ? 'Name & Content' : 
                                   file.matchType === 'name' ? 'Name Match' : 'Content Match'}
                                </Text>
                                <Text type="secondary" style={{ fontSize: 10, display: 'block', margin: 0, color: themeColors.primary, fontWeight: 500 }}>
                                  {file.matchPercentage || calculateAdvancedMatchPercentage(file, searchQuery)}% match
                                </Text>
                              </div>
                            )}
                              </div>
                            </Card>
                          </Col>
                        ))}
                      </Row>
                    )}
                  </div>
                </div>
                )}

                {/* Resize Handle */}
                {showPreview && !isFullscreen && (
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
                    width: isFullscreen ? '100%' : `${panelWidths.preview}%`,
                    minWidth: 0,
                    background: themeColors.surface, 
                    borderRadius: '8px', 
                    padding: '12px', 
                    overflow: 'hidden',
                    boxSizing: 'border-box',
                    transition: isFullscreen ? 'width 0.3s ease' : 'none',
                    height: '100%',
                    maxHeight: '100%'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <Space>
                        <FileTextOutlined style={{ color: themeColors.text }} />
                        {isNewFile ? (
                          <Input
                            value={newFileName}
                            onChange={(e) => setNewFileName(e.target.value)}
                            placeholder="Enter file name..."
                            style={{ 
                              width: '200px',
                              backgroundColor: themeColors.surface,
                              borderColor: themeColors.border,
                              color: themeColors.text
                            }}
                            size="small"
                          />
                        ) : (
                          <Title level={5} style={{ margin: 0, color: themeColors.text }}>
                            {selectedFile ? selectedFile.split(/[\\/]/).pop() : 'No file selected'}
                          </Title>
                        )}
                      </Space>
                      <Space>
                        <Button 
                          size="small"
                          icon={<SearchOutlined />}
                          onClick={() => setInFileSearchVisible(true)}
                          title="Search in file (Ctrl+F)"
                          style={{ backgroundColor: themeColors.primary, borderColor: themeColors.primary, color: '#fff' }}
                        >
                          Search
                        </Button>
                        {searchMatches.length > 0 && (
                          <Space.Compact>
                            <Button 
                              size="small"
                              onClick={() => navigateToMatch('previous')}
                              disabled={searchMatches.length === 0}
                              title="Previous Match"
                            >
                              ←
                            </Button>
                            <Button 
                              size="small"
                              onClick={() => navigateToMatch('next')}
                              disabled={searchMatches.length === 0}
                              title="Next Match"
                            >
                              →
                            </Button>
                            <Text type="secondary" style={{ fontSize: 12, margin: '0 8px' }}>
                              {searchMatches.length > 0 ? `${currentMatchIndex + 1}/${searchMatches.length}` : '0/0'}
                            </Text>
                          </Space.Compact>
                        )}
                        {(selectedFile || isNewFile) && (
                          <Button 
                            type={hasUnsavedChanges ? "primary" : "default"}
                            icon={<FileTextOutlined />} 
                            onClick={isNewFile ? handleSaveNewFile : handleSaveFile}
                            disabled={isNewFile && !newFileName.trim()}
                            style={hasUnsavedChanges ? { 
                              background: '#ff4d4f', 
                              borderColor: '#ff4d4f',
                              color: 'white'
                            } : { 
                              backgroundColor: themeColors.primary, 
                              borderColor: themeColors.primary,
                              color: '#fff'
                            }}
                          >
                            {hasUnsavedChanges ? 'Save*' : 'Save'}
                          </Button>
                        )}
                        <Button 
                          type="text" 
                          icon={isFullscreen ? <CompressOutlined /> : <ExpandOutlined />} 
                          onClick={() => setIsFullscreen(!isFullscreen)}
                          title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                          style={{ color: themeColors.text }}
                        />
                        <Button 
                          type="text" 
                          icon={<CloseOutlined />} 
                          onClick={() => {
                            setShowPreview(false);
                            if (isFullscreen) {
                              setIsFullscreen(false);
                            }
                          }}
                          title="Close Preview"
                          style={{ color: themeColors.text }}
                        />
                      </Space>
                    </div>

                    {/* In-File Search Dialog */}
                    {inFileSearchVisible && (
                      <div style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        background: themeColors.surface,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: '6px',
                        padding: '8px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                      }}>
                        <Input
                          className="in-file-search-input"
                          placeholder="Search in file..."
                          value={inFileSearchQuery}
                          onChange={(e) => {
                            setInFileSearchQuery(e.target.value);
                            handleInFileSearch(e.target.value);
                          }}
                          onPressEnter={() => navigateInFileMatch('next')}
                          style={{ width: '200px' }}
                        />
                        <Space.Compact>
                          <Button 
                            size="small"
                            onClick={() => navigateInFileMatch('previous')}
                            disabled={inFileMatches.length === 0}
                            title="Previous"
                          >
                            ↑
                          </Button>
                          <Button 
                            size="small"
                            onClick={() => navigateInFileMatch('next')}
                            disabled={inFileMatches.length === 0}
                            title="Next"
                          >
                            ↓
                          </Button>
                        </Space.Compact>
                        <Text type="secondary" style={{ fontSize: 12, margin: '0 4px' }}>
                          {inFileMatches.length > 0 ? `${currentInFileMatchIndex + 1}/${inFileMatches.length}` : '0/0'}
                        </Text>
                        <Button 
                          type="text" 
                          size="small"
                          icon={<CloseOutlined />}
                          onClick={() => {
                            setInFileSearchVisible(false);
                            setInFileSearchQuery('');
                            setInFileMatches([]);
                          }}
                        />
                      </div>
                    )}

                    <div style={{ height: 'calc(100% - 60px)' }}>
                      {!selectedFile ? (
                        <Empty
                          description="Select a file to edit"
                          image={Empty.PRESENTED_IMAGE_SIMPLE}
                        />
                      ) : (
                        <div style={{ 
                          display: 'flex', 
                          flexDirection: 'column', 
                          height: '100%',
                          border: `1px solid ${themeColors.border}`,
                          borderRadius: '6px',
                          overflow: 'hidden'
                        }}>
                          {/* Editor Toolbar */}
                          <div style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center',
                            padding: '8px 12px',
                            background: themeColors.surface,
                            borderBottom: `1px solid ${themeColors.border}`,
                            fontSize: '12px'
                          }}>
                            <Space size="small">
                              <Text type="secondary" style={{ color: themeColors.textSecondary }}>Encoding:</Text>
                              <select 
                                value={fileEncoding} 
                                onChange={(e) => setFileEncoding(e.target.value)}
                                style={{ 
                                  border: `1px solid ${themeColors.border}`, 
                                  borderRadius: '4px', 
                                  padding: '2px 6px',
                                  fontSize: '12px',
                                  backgroundColor: themeColors.surface,
                                  color: themeColors.text
                                }}
                              >
                                <option value="utf-8">UTF-8</option>
                                <option value="utf-16">UTF-16</option>
                                <option value="ascii">ASCII</option>
                                <option value="latin1">Latin1</option>
                              </select>
                              <Text type="secondary">Zoom:</Text>
                              <Space.Compact size="small">
                                <Button 
                                  size="small" 
                                  onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                                  disabled={zoomLevel <= 50}
                                  style={{ 
                                    backgroundColor: themeColors.primary, 
                                    borderColor: themeColors.primary, 
                                    color: '#fff'
                                  }}
                                >
                                  -
                                </Button>
                                <span style={{ 
                                  padding: '0 8px', 
                                  minWidth: '40px', 
                                  textAlign: 'center', 
                                  color: themeColors.text,
                                  backgroundColor: themeColors.surface,
                                  border: `1px solid ${themeColors.border}`,
                                  borderRadius: '4px'
                                }}>
                                  {zoomLevel}%
                                </span>
                                <Button 
                                  size="small" 
                                  onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                                  disabled={zoomLevel >= 200}
                                  style={{ 
                                    backgroundColor: themeColors.primary, 
                                    borderColor: themeColors.primary, 
                                    color: '#fff'
                                  }}
                                >
                                  +
                                </Button>
                              </Space.Compact>
                            </Space>
                            <Space size="small">
                              <Text type="secondary" style={{ color: themeColors.textSecondary }}>
                                Ln {cursorPosition.line}, Col {cursorPosition.column}
                              </Text>
                              <Text type="secondary" style={{ color: themeColors.textSecondary }}>
                                {fileContent.length} chars, {wordCount} words
                              </Text>
                            </Space>
                          </div>
                          
                          {/* Editor with Line Numbers */}
                          <div style={{ 
                            display: 'flex', 
                            flex: 1, 
                            overflow: 'hidden',
                            fontSize: `${14 * (zoomLevel / 100)}px`,
                            backgroundColor: themeColors.editor
                          }}>
                            {/* Line Numbers */}
                            <div style={{ 
                              background: themeColors.surface,
                              borderRight: `1px solid ${themeColors.border}`,
                              padding: '8px 4px',
                              fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                              fontSize: 'inherit',
                              lineHeight: '1.5',
                              color: themeColors.editorLineNumbers,
                              userSelect: 'none',
                              minWidth: '50px',
                              textAlign: 'right'
                            }}>
                              {fileContent.split('\n').map((_, index) => (
                                <div key={index} style={{ height: '1.5em' }}>
                                  {index + 1}
                                </div>
                              ))}
                            </div>
                            
                            {/* Text Editor */}
                            <TextArea
                              className="file-content-textarea"
                              value={fileContent}
                              onChange={(e) => {
                                setFileContent(e.target.value);
                                setHasUnsavedChanges(true);
                                updateEditorStats(e.target.value);
                              }}
                              onSelect={(e) => {
                                const target = e.target as HTMLTextAreaElement;
                                updateEditorStats(target.value, target.selectionStart);
                              }}
                              onKeyUp={(e) => {
                                const target = e.target as HTMLTextAreaElement;
                                updateEditorStats(target.value, target.selectionStart);
                              }}
                              placeholder="File content will appear here..."
                              style={{ 
                                flex: 1,
                                fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                                fontSize: 'inherit',
                                lineHeight: 1.5,
                                border: 'none',
                                boxShadow: 'none',
                                backgroundColor: themeColors.editor,
                                color: themeColors.editorText,
                                resize: 'none',
                                padding: '8px',
                                outline: 'none'
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab Content */}
            {activeTab === 'settings' && (
              <div style={{ 
                background: themeColors.surface, 
                borderRadius: '8px', 
                padding: '24px',
                height: 'calc(100% - 20px)',
                display: 'flex',
                flexDirection: 'column',
                color: themeColors.text
              }}>
                <div>
                  <Title level={3} style={{ marginBottom: '24px', color: themeColors.text }}>
                    Settings
                  </Title>
                  
                  {/* Theme Selection */}
                  <div style={{ marginBottom: '32px' }}>
                    <Text strong style={{ display: 'block', marginBottom: '16px', color: themeColors.text }}>
                      Theme Selection
                    </Text>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                      {Object.keys(themes).map((theme) => (
                        <Button
                          key={theme}
                          type={currentTheme === theme ? 'primary' : 'default'}
                          onClick={() => handleThemeChange(theme)}
                          style={{
                            height: '60px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '4px',
                            textTransform: 'capitalize',
                            backgroundColor: currentTheme === theme ? themeColors.primary : themeColors.surface,
                            borderColor: currentTheme === theme ? themeColors.primary : themeColors.border,
                            color: currentTheme === theme ? '#fff' : themeColors.text
                          }}
                        >
                          <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: themes[theme as keyof typeof themes].primary,
                            border: '2px solid #fff'
                          }} />
                          {theme}
                        </Button>
                      ))}
                      <Button
                        type={currentTheme === 'custom' ? 'primary' : 'default'}
                        onClick={() => setCurrentTheme('custom')}
                        style={{
                          height: '60px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '4px',
                          backgroundColor: currentTheme === 'custom' ? themeColors.primary : themeColors.surface,
                          borderColor: currentTheme === 'custom' ? themeColors.primary : themeColors.border,
                          color: currentTheme === 'custom' ? '#fff' : themeColors.text
                        }}
                      >
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4)',
                          border: '2px solid #fff'
                        }} />
                        Custom
                      </Button>
                    </div>
                  </div>

                  {/* Custom Color Picker */}
                  {currentTheme === 'custom' && (
                    <div style={{ marginBottom: '32px' }}>
                      <Text strong style={{ display: 'block', marginBottom: '16px', color: themeColors.text }}>
                        Custom Colors
                      </Text>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                        {Object.keys(customColors).map((colorKey) => (
                          <div key={colorKey} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Text style={{ minWidth: '100px', color: themeColors.text, textTransform: 'capitalize' }}>
                              {colorKey.replace(/([A-Z])/g, ' $1').trim()}:
                            </Text>
                            <input
                              type="color"
                              value={customColors[colorKey as keyof typeof customColors]}
                              onChange={(e) => handleCustomColorChange(colorKey, e.target.value)}
                              style={{
                                width: '40px',
                                height: '32px',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                              }}
                            />
                            <Input
                              value={customColors[colorKey as keyof typeof customColors]}
                              onChange={(e) => handleCustomColorChange(colorKey, e.target.value)}
                              style={{ flex: 1 }}
                              size="small"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Theme Preview */}
                  <div style={{ marginBottom: '32px' }}>
                    <Text strong style={{ display: 'block', marginBottom: '16px', color: themeColors.text }}>
                      Theme Preview
                    </Text>
                    <div style={{
                      padding: '16px',
                      background: themeColors.background,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: '8px',
                      display: 'flex',
                      gap: '16px'
                    }}>
                      <div style={{
                        width: '60px',
                        height: '40px',
                        background: themeColors.sidebar,
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: themeColors.sidebarText,
                        fontSize: '12px'
                      }}>
                        Sidebar
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          padding: '8px 12px',
                          background: themeColors.surface,
                          border: `1px solid ${themeColors.border}`,
                          borderRadius: '4px',
                          color: themeColors.text,
                          fontSize: '12px'
                        }}>
                          Main Content
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Application Settings */}
                  <div style={{ marginBottom: '16px' }}>
                    <Text strong style={{ color: themeColors.text }}>Application Settings</Text>
                  </div>
                  <div style={{ marginBottom: '16px' }}>
                    <Text style={{ color: themeColors.textSecondary }}>Configure your Document Manager application preferences.</Text>
                  </div>
                  
                  {/* Version Information */}
                  <div style={{ 
                    background: themeColors.surface, 
                    border: `1px solid ${themeColors.border}`, 
                    borderRadius: '8px', 
                    padding: '16px', 
                    marginBottom: '16px' 
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <Text strong style={{ color: themeColors.text }}>Version Information</Text>
                      <Button 
                        type="primary" 
                        size="small"
                        onClick={async () => {
                          try {
                            await window.electronAPI.checkForUpdates();
                            message.info('Checking for updates...');
                          } catch (error) {
                            message.error('Failed to check for updates');
                          }
                        }}
                        style={{ 
                          backgroundColor: themeColors.primary,
                          borderColor: themeColors.primary
                        }}
                      >
                        Check for Updates
                      </Button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Text style={{ color: themeColors.textSecondary }}>Current Version:</Text>
                      <Text style={{ color: themeColors.text, fontFamily: 'monospace' }}>v1.0.0</Text>
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <Text style={{ color: themeColors.textSecondary, fontSize: '12px' }}>
                        Document Manager - A powerful desktop application for managing and searching through documents
                      </Text>
                    </div>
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