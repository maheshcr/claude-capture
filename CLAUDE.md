# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a new NPM package project called `claude-capture` - an add-on for Claude Code that automatically captures
prompts and responses during Claude Code sessions. The project is in the initial planning phase with only a PRD.md file
containing the complete specification.

## Project Architecture

### Core Components (To Be Implemented)

- **CLI Entry Point** (`bin/claude-capture.js`): Main command-line interface
- **Installer** (`lib/installer.js`): Handles Claude Code hooks setup in `~/.claude/settings.json`
- **Session Manager** (`lib/session-manager.js`): Manages session boundaries and file naming
- **Data Parser** (`lib/data-parser.js`): Processes Claude Code hook JSON input/output
- **Markdown Writer** (`lib/markdown-writer.js`): Generates formatted session files

### Key Integration Points

- **Claude Code Hooks**: Uses `PostToolUse` and `Stop` hooks for automatic capture
- **Local Storage**: Stores all captured sessions in `~/.claudecode-capture/` organized by project
- **Session Logic**: 5-minute continuation, 30-minute timeout for new sessions

## Development Commands

Since this is a new project with no existing code, you'll need to:

1. **Initialize NPM package**: `npm init`
2. **Create package structure** as defined in PRD.md:
   - `bin/claude-capture.js`
   - `lib/` directory with core modules
   - `templates/hooks-config.json`

## Technical Requirements

### CLI Commands to Implement

- `claude-capture post-tool` - Primary hook processor
- `claude-capture session-end` - Session completion handler
- `claude-capture status` - Show capture statistics
- `claude-capture disable/enable` - Toggle capture
- `claude-capture uninstall` - Clean removal

### Data Flow

1. Claude Code triggers hooks during normal operation
2. Hook commands receive JSON via stdin containing tool input/output
3. Extract user prompts and Claude responses, removing system metadata
4. Organize into markdown files by working directory and session boundaries
5. Update session metadata (timestamps, interaction counts)

### File Organization Pattern

```
~/.claudecode-capture/
├── {project-name}/
│   ├── session-001.md
│   ├── session-002.md
├── {project-name-2}/     # Handle duplicate folder names
```

## Important Implementation Notes

- **Zero Configuration**: Package must work immediately after `npm install -g claude-capture`
- **Non-Intrusive**: Cannot interrupt Claude Code workflow if capture fails
- **Data Safety**: Atomic file writes, backup existing hook configs before modification
- **Working Directory Context**: Use folder name only, store full path in metadata
- **Session Boundaries**: Gap ≤ 5 minutes continues session, > 30 minutes starts new session
