# Multi-Page React Markdown Editor

A feature-rich, client-side markdown editor built with React, Zustand, and Tailwind CSS.

## Features

- **Multi-page Editing**: Create and manage multiple markdown files.
- **Live Preview**: Real-time HTML rendering with syntax highlighting.
- **Persistence**: Automatic client-side saving using Local Storage.
- **Formatting Toolbar**: Quick actions for bold and italic text.
- **Word Count**: Integrated status bar with document metadata.
- **Theme Support**: Seamless toggling between light and dark modes.
- **Dockerized**: Easy deployment with Docker and Docker Compose.

## Getting Started

### Prerequisites

- Node.js (v18+)
- Docker and Docker Compose (optional)

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

### Running with Docker

1. Build and start the container:
   ```bash
   docker-compose up -d
   ```
2. Access the application at `http://localhost:3000`.

## Requirements Verification

- **Zustand Store**: Accessible via `window.zustandStore`.
- **Local Storage**: Verification state via `window.getLocalStorageState()`.
- **Data Attributes**: All interactive elements include `data-testid` for testing.
