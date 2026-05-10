# BrowserFetch

A browser-based system information viewer inspired by [fastfetch](https://github.com/fastfetch-cli/fastfetch). Displays OS, browser, hardware, and environment details with ASCII art in a terminal-inspired UI.

## Features

- **System Info**: OS, browser, resolution, CPU cores, memory, GPU, and more
- **ASCII Art**: OS-specific terminal art (macOS, Windows, Linux, Android, iOS)
- **Dark Theme**: Terminal-inspired monospace design
- **Responsive**: Adapts layout for mobile and desktop

## Tech Stack

- Vue 3 with `<script setup>` + TypeScript
- Vite for build tooling
- Pure browser APIs (no backend needed)

## Usage

```bash
# install dependencies
bun install

# start dev server
bun run dev

# build for production
bun run build

# preview production build
bun run preview
```

## Info Categories

| Category | Details |
|----------|---------|
| OS & Host | OS name, hostname, platform |
| Browser | Name, version, vendor, language |
| Hardware | CPU cores, memory, GPU, pixel ratio |
| Display | Resolution, color depth, theme |
| Storage | Cookies, localStorage, sessionStorage, IndexedDB |
| Network | Online status, connection type |
| Privacy | Do Not Track setting, touch support |
