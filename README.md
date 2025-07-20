# claude-capture

Automatically capture Claude Code prompts and responses, organizing them locally by project context with zero user
intervention required.

## Overview

A seamless NPM package that integrates with Claude Code's hook system to automatically capture all your prompts and
Claude's responses, organizing them into readable markdown files by project directory.

## Features

- 🔧 **Zero Configuration**: Works immediately after installation
- 📁 **Project Organization**: Automatically organizes sessions by working directory
- 📝 **Markdown Output**: Clean, searchable markdown files
- ⏱️ **Smart Sessions**: Intelligent session boundary detection
- 🔒 **Local Storage**: All data stored locally in `~/.claudecode-capture/`
- 🚫 **Non-Intrusive**: Never interrupts your Claude Code workflow

## Installation

```bash
npm install -g claude-capture
```

The package automatically configures Claude Code hooks during installation. No additional setup required!

## Usage

Simply use Claude Code as normal. All prompts and responses are automatically captured and organized into session files.

### Session Files

Sessions are stored in `~/.claudecode-capture/` organized by project:

```
~/.claudecode-capture/
├── my-project/
│   ├── session-001.md
│   ├── session-002.md
└── another-project/
    ├── session-001.md
```

## CLI Commands

- `claude-capture status` - Show capture statistics
- `claude-capture disable` - Temporarily disable capture
- `claude-capture enable` - Re-enable capture
- `claude-capture uninstall` - Remove hooks and cleanup

## Development

This project is currently in development. See [Tasks.md](Tasks.md) for implementation progress.

## License

MIT
