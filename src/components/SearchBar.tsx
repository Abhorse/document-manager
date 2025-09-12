import React from 'react';
import { Input, Select, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  const searchOptions = [
    { value: 'name', label: 'Search by Name' },
    { value: 'content', label: 'Search by Content' },
    { value: 'both', label: 'Search Both' },
  ];

  return (
    <Space.Compact style={{ width: '100%' }}>
      <Select
        defaultValue="both"
        options={searchOptions}
        style={{ width: 150 }}
      />
      <Input
        placeholder="Search files..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        prefix={<SearchOutlined />}
        allowClear
        style={{ flex: 1 }}
      />
    </Space.Compact>
  );
};

export default SearchBar;
