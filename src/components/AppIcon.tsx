import React from 'react';

interface AppIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const AppIcon: React.FC<AppIconProps> = ({ size = 24, className, style }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      {/* Document with search */}
      <rect x="4" y="3" width="12" height="16" rx="2" fill="currentColor" opacity="0.9"/>
      <rect x="5" y="2" width="12" height="16" rx="2" fill="currentColor" opacity="0.7"/>
      
      {/* Search magnifying glass */}
      <circle cx="12" cy="8" r="3" fill="none" stroke="#2563eb" stroke-width="2"/>
      <line x1="14" y1="10" x2="16" y2="12" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>
      
      {/* Document lines */}
      <line x1="7" y1="12" x2="13" y2="12" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="7" y1="14" x2="12" y2="14" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="7" y1="16" x2="11" y2="16" stroke="#6b7280" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  );
};

export default AppIcon;

