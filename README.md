# Notekeeper - Your Everyday Notes

![Notekeeper Logo](./src/images/logo-dark.svg)

> Streamline your daily note-taking with Notekeeper. Organize, access, and enhance productivity with ease. Your go-to platform for managing your everyday notes.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo](#demo)
- [Installation](#installation)
- [Usage](#usage)
- [Technical Stack](#technical-stack)
- [Project Structure](#project-structure)
- [Components](#components)
- [Browser Support](#browser-support)

## 🌟 Overview

**Notekeeper** is a modern, responsive web-based note-taking application designed for effortless organization and management of daily notes. Built with vanilla JavaScript, HTML5, and CSS3, it provides a clean, intuitive interface for creating, organizing, and accessing notes across different notebooks.

### Why Notekeeper?

- **Privacy-First**: All data stays on your device
- **Fast Performance**: No server dependencies, instant loading
- **Offline Capable**: Works without internet connection
- **Zero Setup**: No registration or configuration required
- **Cross-Platform**: Works on any modern web browser

## ✨ Features

### 📝 Core Functionality
- **Notebook Organization**: Create and manage multiple notebooks to categorize your notes
- **Note Creation & Management**: Add, edit, and organize notes within notebooks
- **Local Storage**: All data is stored locally in the browser's localStorage for privacy and offline access
- **Real-time Updates**: Dynamic UI updates without page refreshes

### 🎨 User Experience
- **Dual Theme Support**: Toggle between light and dark themes with persistent preferences
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Sidebar Navigation**: Collapsible sidebar for easy notebook navigation
- **Interactive Tooltips**: Helpful tooltips for better user guidance
- **Material Design**: Clean, modern UI following Material Design principles

### 🛠 Technical Features
- **Modular Architecture**: Component-based JavaScript structure for maintainability
- **Local Database**: Custom localStorage-based database system for data persistence
- **Event-Driven**: Efficient event handling and DOM manipulation
- **Accessible**: ARIA labels and semantic HTML for accessibility compliance

## 🚀 Demo

### Screenshots

#### Light Theme
![Light Theme Interface](./src/images/screenshot-light.png)

#### Dark Theme
![Dark Theme Interface](./src/images/screenshot-dark.png)

## 📦 Installation

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/notekeeper.git
   cd notekeeper
   ```


3. **Start taking notes!**
   - Create your first notebook
   - Add notes and organize your thoughts

## 🎯 Usage

### Creating Your First Notebook

1. Click the **"+"** button next to "NOTEBOOK" in the sidebar
2. Type a name for your notebook and press Enter
3. Your new notebook will appear in the sidebar

### Adding Notes

1. Select a notebook from the sidebar
2. Click the **"New note"** button (floating action button)
3. Fill in the note title and content
4. Click **"Save"** to store your note

### Managing Notes

- **Edit**: Click on any note to edit its content
- **Delete**: Use the delete option in the note menu
- **Organize**: Drag and drop notes between notebooks

### Theme Switching

- Click the theme toggle button in the header
- Your preference will be saved automatically
- Switch between light and dark modes anytime

## 🛠 Technical Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling, animations, and responsive design |
| **JavaScript (ES6+)** | Application logic and interactivity |
| **Material Symbols** | Consistent iconography |
| **Google Fonts** | Typography (Kumbh Sans) |
| **localStorage** | Client-side data persistence |

## 📁 Project Structure

```
notekeeper/
├── 📄 index.html              # Main application entry point
├── 🎨 favicon.svg             # Application favicon
├── 📖 style-guide.md          # Design system documentation
├── 📖 README.md               # Project documentation
└── 📁 src/
    ├── 📁 css/
    │   └── 🎨 style.css       # Main stylesheet with theme support
    ├── 📁 images/
    │   ├── 🖼️ logo-light.svg   # Light theme logo
    │   └── 🖼️ logo-dark.svg    # Dark theme logo
    └── 📁 js/
        ├── ⚙️ app.js           # Main application logic
        ├── 🖥️ client.js        # UI rendering and DOM manipulation
        ├── 💾 db.js            # Local storage database operations
        ├── 🎨 theme.js         # Theme switching functionality
        ├── 🔧 utils.js         # Utility functions and helpers
        └── 📁 components/
            ├── 🃏 Card.js      # Note card component
            ├── 📋 Modal.js     # Modal dialogs for confirmations
            ├── 🧭 NavItem.js   # Sidebar navigation items
            └── 💬 Tooltip.js   # Tooltip component
```

## 🧩 Components

### Core Architecture

#### **Database Layer (`db.js`)**
- CRUD operations for notebooks and notes
- JSON-based local storage management
- Automatic data synchronization

```javascript
// Example: Creating a new note
const noteData = db.post.note(notebookId, {
  title: "My Note",
  content: "Note content here"
});
```

#### **Client Layer (`client.js`)**
- UI rendering and updates
- DOM manipulation
- Component lifecycle management

#### **Application Layer (`app.js`)**
- Event handling and coordination
- User interactions
- Application initialization

### Component System

| Component | Purpose |
|-----------|---------|
| **Card** | Individual note display and interaction |
| **Modal** | Confirmation dialogs and forms |
| **NavItem** | Sidebar navigation elements |
| **Tooltip** | Contextual help and information |

## 🌐 Browser Support

| Browser | Minimum Version | Notes |
|---------|----------------|-------|
| Chrome | 60+ | Full support |
| Firefox | 55+ | Full support |
| Safari | 12+ | Full support |
| Edge | 79+ | Full support |
| Opera | 47+ | Full support |

### Required Features
- ES6 Modules support
- localStorage API
- CSS Grid and Flexbox
- CSS Custom Properties


### Development Guidelines

- Use semantic HTML
- Follow CSS BEM methodology
- Write vanilla JavaScript (no frameworks)
- Ensure accessibility compliance
- Test across different browsers
- Maintain responsive design


## 🙏 Acknowledgments

- **Material Design** - For design inspiration and guidelines
- **Google Fonts** - For the beautiful Kumbh Sans typography
- **Material Symbols** - For the comprehensive icon set

---



**Made with ❤️ by Abdullah Awad**

*Copyright 2023 Abdullah Awad*