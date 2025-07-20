# Product Requirements Document: Claude Code Session Capture Add-on

## Overview

A seamless NPM package that automatically captures Claude Code prompts and responses, organizing them locally by project
context with zero user intervention required.

## Core Functionality

### 1. Automatic Capture System

- **Hook Integration**: Uses Claude Code's `PostToolUse` and `Stop` hooks
- **Seamless Operation**: No user intervention during normal Claude Code usage
- **Local Storage Only**: All data stored in `~/.claudecode-capture/`

### 2. Session Management

- **Session Boundaries**:
  - Gap ≤ 5 minutes: Continue current session
  - Gap > 30 minutes: Start new session
- **Session Tracking**: Per working directory timestamp tracking
- **File Naming**: Sequential numbering (`session-001.md`, `session-002.md`, etc.)

### 3. Data Organization

```
~/.claudecode-capture/
├── project1/
│   ├── session-001.md
│   ├── session-002.md
├── project2/
│   ├── session-001.md
├── project1-2/           # Handle duplicate folder names
│   ├── session-001.md
└── utils/
    ├── session-001.md
```

## Technical Specifications

### Installation Requirements

- **Command**: `npm install -g claude-capture`
- **Auto-Setup**: Automatically installs hooks into `~/.claude/settings.json`
- **Directory Creation**: Creates `~/.claudecode-capture/` if not exists
- **Zero Configuration**: Works immediately post-install

### Hook Configuration

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "claude-capture post-tool"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "claude-capture session-end"
          }
        ]
      }
    ]
  }
}
```

### Data Processing Rules

#### Prompt Extraction

- Parse `tool_input` from hook JSON
- Extract user's original prompt text only
- Remove any system metadata or tool parameters
- Preserve user's original formatting

#### Response Processing

- Capture Claude's response from `tool_response`
- Remove system messages and metadata
- Preserve all user-facing formatting (code blocks, lists, emphasis)
- Include complete response content

#### Working Directory Handling

- Use only the current folder name (not full path)
- Store full path in session metadata
- Handle duplicate folder names:
  - First occurrence: `project1/`
  - Second occurrence: `project1-2/`
  - Third occurrence: `project1-3/`
  - Continue sequence as needed

### Session File Format

```markdown
# Claude Code Session 001

**Started:** 2025-07-20 14:30:15  
**Working Directory:** /home/user/projects/my-app  
**Last Updated:** 2025-07-20 15:45:22  
**Total Interactions:** 3

---

## Interaction 1 (14:30:15)

**Prompt:**
```

Help me refactor this function to be more readable

```

**Response:**
```

I'll help you refactor that function. Let me first take a look at the current code...

[Complete Claude response with preserved formatting]

```

---

## Interaction 2 (14:35:30)
**Prompt:**
```

Can you also add error handling?

```

**Response:**
```

Absolutely! Here's the refactored function with proper error handling...

[Complete Claude response]

```

---

## Interaction 3 (15:45:22)
**Prompt:**
```

Now let's add some unit tests

```

**Response:**
```

Great idea! Let's create comprehensive unit tests...

[Complete Claude response]

```

```

## Package Structure

### NPM Package Layout

```
claude-capture/
├── package.json
├── README.md
├── bin/
│   └── claude-capture.js        # CLI entry point
├── lib/
│   ├── installer.js             # Hook installation logic
│   ├── session-manager.js       # Session boundary management
│   ├── data-parser.js           # JSON input parsing
│   ├── markdown-writer.js       # File generation
│   └── utils.js                 # Helper functions
└── templates/
    └── hooks-config.json        # Hook configuration template
```

### Core Components

#### 1. Installer (`lib/installer.js`)

- Modify `~/.claude/settings.json` to add hooks
- Create `~/.claudecode-capture/` directory
- Handle existing hook configurations (merge, don't overwrite)
- Validation of Claude Code installation

#### 2. Session Manager (`lib/session-manager.js`)

- Track last interaction timestamp per directory
- Determine session boundaries (30-minute rule)
- Generate sequential session file names
- Handle folder name conflicts

#### 3. Data Parser (`lib/data-parser.js`)

- Parse hook JSON input from stdin
- Extract user prompt from `tool_input`
- Extract Claude response from `tool_response`
- Clean system metadata and preserve user formatting

#### 4. Markdown Writer (`lib/markdown-writer.js`)

- Generate session file headers
- Format interaction entries
- Append new interactions to existing sessions
- Update session metadata (last updated, interaction count)

### CLI Commands

#### Primary Commands

- `claude-capture post-tool` - Process PostToolUse hook
- `claude-capture session-end` - Process Stop hook

#### Management Commands

- `claude-capture status` - Show capture status and stats
- `claude-capture disable` - Temporarily disable capture
- `claude-capture enable` - Re-enable capture
- `claude-capture uninstall` - Remove hooks and cleanup

## User Experience

### Installation Flow

1. User runs `npm install -g claude-capture`
2. Package automatically configures Claude Code hooks
3. Creates capture directory structure
4. Ready to use immediately - no additional setup

### Runtime Behavior

1. User works normally with Claude Code
2. Each prompt/response automatically captured
3. Sessions organized by working directory
4. Files updated in real-time with proper timestamps

### File Discovery

- Navigate to `~/.claudecode-capture/`
- Browse by project folder names
- Sequential session files for easy chronological review
- Standard markdown format for universal compatibility

## Error Handling

### Installation Errors

- Graceful fallback if Claude Code not installed
- Backup existing hook configurations before modification
- Rollback capability if installation fails

### Runtime Errors

- Continue Claude Code operation if capture fails
- Log errors to dedicated error file
- Don't interrupt user workflow for capture issues

### Data Integrity

- Atomic file writes to prevent corruption
- Handle concurrent Claude Code sessions
- Validate JSON input before processing

## Success Metrics

- Zero user configuration required post-install
- No interruption to existing Claude Code workflow
- 100% capture rate of intended prompt/response pairs
- Clean, searchable markdown output files
- Reliable session boundary detection

This PRD provides the complete specification for building the Claude Code session capture add-on with all the
requirements and technical details needed for implementation.
