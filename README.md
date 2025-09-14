# Document Manager

A powerful desktop application for managing and searching through documents with advanced text search capabilities and customizable themes.

![Document Manager](src/assets/icon.svg)

## 🚀 Features

### Core Functionality
- **Advanced Document Search**: Search through files by name and content with match percentage scoring
- **Multiple Search Modes**: Exact, substring, and partial matching with case sensitivity options
- **File Management**: Create, edit, and save text files with real-time preview
- **Folder Navigation**: Browse and select folders with nested directory support
- **Text Editor**: Built-in editor with syntax highlighting, line numbers, and zoom controls

### User Interface
- **Multiple Themes**: Light, Dark, Grey, Blue, Green, Purple, and Custom color schemes
- **Responsive Layout**: Adaptive interface that works on different screen sizes
- **View Modes**: List view, small/medium/large icon views for file browsing
- **Resizable Panels**: Adjustable file list and editor panels
- **Fullscreen Mode**: Distraction-free editing experience

### Advanced Features
- **Auto-Updater**: Built-in update checking and installation
- **Theme Persistence**: Settings saved between sessions
- **File Type Support**: Extensive support for text-based file formats
- **Search Highlighting**: Visual highlighting of search matches
- **In-File Search**: Find text within opened documents
- **Word Count**: Real-time word and character counting

## 📁 Project Structure

```
DocumentManager/
├── src/
│   ├── App.tsx                 # Main application component
│   ├── App.css                 # Global styles and theme overrides
│   ├── index.html              # HTML template
│   ├── index.ts                # Electron main process
│   ├── preload.ts              # Preload script for secure IPC
│   ├── renderer.tsx            # Renderer process entry point
│   ├── assets/                 # Application icons and images
│   │   ├── icon.svg            # Main application icon (SVG)
│   │   ├── icon.png            # Application icon (PNG)
│   │   └── icon-simple.svg     # Simplified icon variant
│   ├── components/             # Reusable UI components
│   │   ├── AppIcon.tsx         # Custom application icon component
│   │   ├── FileEditor.tsx      # Text editor component
│   │   ├── FileList.tsx        # File listing component
│   │   ├── FolderSelector.tsx  # Folder selection component
│   │   ├── MainLayout.tsx      # Main layout wrapper
│   │   └── SearchBar.tsx       # Search input component
│   ├── hooks/                  # Custom React hooks
│   │   └── useTheme.ts         # Theme management hook
│   ├── types/                  # TypeScript type definitions
│   │   └── electron.d.ts       # Electron API type definitions
│   └── utils/                  # Utility functions
│       └── fileUtils.tsx       # File handling utilities
├── dist/                       # Built application (after build)
├── out/                        # Electron Forge output
├── package.json                # Project dependencies and scripts
├── forge.config.ts             # Electron Forge configuration
├── tsconfig.json               # TypeScript configuration
├── webpack.*.config.ts         # Webpack configuration files
└── README.md                   # This file
```

## 🛠️ Development Setup

### Prerequisites
- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Git**: For version control

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd DocumentManager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

## 📜 Available Scripts

### Development
```bash
# Start the application in development mode
npm start

# Start with hot reloading
npm run start:dev
```

### Building
```bash
# Package the application (creates executable)
npm run package

# Build for Windows
npm run build:win

# Build for macOS
npm run build:mac

# Build for Linux
npm run build:linux

# Build for all platforms
npm run build
```

### Distribution
```bash
# Create distributable packages
npm run make

# Create Windows installer
npm run make:win

# Create macOS installer
npm run make:mac

# Create Linux packages
npm run make:linux
```

### Development Tools
```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Type checking
npm run type-check
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
# Development mode
NODE_ENV=development

# Update server URL (for auto-updater)
UPDATE_SERVER_URL=https://your-update-server.com

# Application settings
APP_NAME=Document Manager
APP_VERSION=1.0.0
```

### Electron Forge Configuration
The `forge.config.ts` file contains:
- **Packager settings**: Icon, app metadata, protocols
- **Maker configurations**: Windows (Squirrel), macOS (ZIP), Linux (RPM/Deb)
- **Plugin settings**: Webpack, auto-unpack, fuses

### Webpack Configuration
- **Main process**: `webpack.main.config.ts`
- **Renderer process**: `webpack.renderer.config.ts`
- **Rules**: `webpack.rules.ts`
- **Plugins**: `webpack.plugins.ts`

## 🎨 Theming System

### Available Themes
- **Light**: Clean, bright interface
- **Dark**: Dark mode for low-light environments
- **Grey**: Neutral, professional appearance
- **Blue**: Corporate blue color scheme
- **Green**: Nature-inspired green theme
- **Purple**: Creative purple color palette
- **Custom**: User-defined color scheme

### Theme Customization
Themes are defined in `src/App.tsx` in the `themes` object:

```typescript
const themes = {
  light: {
    primary: '#1890ff',
    secondary: '#f0f0f0',
    background: '#ffffff',
    surface: '#fafafa',
    text: '#000000',
    // ... more colors
  },
  // ... other themes
};
```

### Adding New Themes
1. Add theme definition to `themes` object
2. Add theme button to Settings UI
3. Update theme selector grid
4. Test theme across all components

## 🔍 Search System

### Search Modes
- **Exact**: Perfect string matches
- **Substring**: Partial string matches
- **Partial**: Fuzzy matching with percentage scoring

### Search Features
- **Content Search**: Search within file contents
- **Name Search**: Search by filename
- **Combined Search**: Search both name and content
- **Case Sensitivity**: Toggle case-sensitive matching
- **Match Highlighting**: Visual highlighting of matches
- **Percentage Scoring**: Relevance scoring for results

## 🔄 Auto-Updater

### Configuration
The auto-updater is configured in `src/index.ts`:

```typescript
autoUpdater.checkForUpdatesAndNotify();
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;
```

### Update Flow
1. **Check**: App checks for updates on startup
2. **Notify**: User is notified if update is available
3. **Download**: User chooses to download update
4. **Install**: Update is installed on app restart

### Manual Update Check
Users can manually check for updates via the Settings page.

## 🐛 Debugging

### Development Mode
```bash
# Start with DevTools open
npm start

# Start with verbose logging
DEBUG=* npm start
```

### Debugging Tools
- **Electron DevTools**: Built-in debugging tools
- **Console Logging**: Extensive logging throughout the app
- **React DevTools**: Available in development mode
- **Network Tab**: Monitor IPC communication

### Common Issues
1. **Icon not showing**: Check icon file paths and formats
2. **Build failures**: Ensure all dependencies are installed
3. **Theme not applying**: Check theme object structure
4. **Search not working**: Verify file permissions and paths

## 📦 Building for Production

### Windows
```bash
# Create Windows installer
npm run make:win

# Output: out/make/squirrel.windows/x64/
```

### macOS
```bash
# Create macOS app bundle
npm run make:mac

# Output: out/make/zip/darwin/x64/
```

### Linux
```bash
# Create Linux packages
npm run make:linux

# Output: out/make/zip/linux/x64/
```

## 🚀 Deployment

### Distribution Methods
1. **Direct Distribution**: Share the `dist` folder
2. **Installer**: Use the generated installers
3. **Auto-Updates**: Set up update server
4. **Package Managers**: Create platform-specific packages

### Update Server Setup
1. Host update files on a web server
2. Configure `remoteReleases` in `forge.config.ts`
3. Set up proper MIME types for update files
4. Implement update API endpoints

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Use TypeScript for all new code
- Follow existing naming conventions
- Add comments for complex logic
- Maintain consistent formatting

### Testing
- Test on multiple platforms
- Verify theme changes
- Test search functionality
- Check auto-updater behavior

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **aashish.bhorse** - *Initial work* - [aashish.bhorse@thepsi.com](mailto:aashish.bhorse@thepsi.com)

## 🙏 Acknowledgments

- [Electron](https://electronjs.org/) - Cross-platform desktop app framework
- [React](https://reactjs.org/) - UI library
- [Ant Design](https://ant.design/) - UI component library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript

## 📞 Support

For support, email [aashish.bhorse@thepsi.com](mailto:aashish.bhorse@thepsi.com) or create an issue in the repository.

---

**Document Manager** - Making document management simple and efficient! 📄✨
