export interface ElectronAPI {
  selectFolder: () => Promise<{ canceled: boolean; filePaths: string[] }>;
  getFiles: (folderPath: string, showNested: boolean) => Promise<FileItem[]>;
  searchFiles: (folderPath: string, query: string) => Promise<FileItem[]>;
  readFile: (filePath: string) => Promise<string>;
  writeFile: (filePath: string, content: string) => Promise<void>;
  createFile: (folderPath: string, fileName: string) => Promise<void>;
}

export interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'folder';
  size?: number;
  modified?: Date;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
