# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a VS Code extension called "LLM Commit" that generates Git commit messages using OpenAI-compatible APIs. The extension integrates with VS Code's Source Control panel and provides a button to automatically generate commit messages based on staged changes.

## Development Commands

### Build and Package
- `npm run compile` - Compile TypeScript using webpack in development mode
- `npm run watch` - Watch mode for development (auto-recompiles on changes)
- `npm run package` - Build production bundle with hidden source maps
- `npm run vscode:prepublish` - Pre-publish hook that runs package

### Testing and Quality
- `npm run lint` - Run ESLint on TypeScript files in src/
- `npm run pretest` - Prepare for testing (compile tests, compile extension, lint)
- `npm run test` - Run VS Code extension tests
- `npm run compile-tests` - Compile test files
- `npm run watch-tests` - Watch mode for tests

### Development Workflow
1. Run `npm run watch` during development for automatic recompilation
2. Press F5 in VS Code to open a new Extension Development Host window
3. Make changes to the code and test in the development host
4. Run `npm run lint` before committing to ensure code quality

## Architecture

### Core Components

**src/extension.ts** - Main extension entry point
- `activate()` - Extension activation handler, registers the main command
- `generateCommitMessage()` - Core logic for calling LLM API and processing response
- `getStagedDiff()` - Retrieves staged git diff using VS Code's Git API
- `getProviderConfig()` - Manages provider-specific configurations (OpenAI, LM Studio, Ollama, Custom)

### Key Interfaces
- `OpenAIMessage` - Structure for chat completion messages
- `OpenAIResponse` - Expected response format from LLM APIs
- `ProviderConfig` - Configuration object for different LLM providers

### VS Code Integration
- Uses VS Code's Git API through `vscode.git` extension
- Adds command `llm-commit.generate` to SCM/title menu
- Integrates with Source Control panel via progress indicator
- Stores generated commit message in repository's input box

### Configuration System
The extension provides configurable settings through VS Code's configuration API:
- Provider selection (lm-studio, ollama, openai, custom)
- API endpoints and keys
- Model selection
- Prompt template with `{diff}` placeholder
- Maximum diff length limit (default 4000 characters)

### Error Handling
- Comprehensive error handling for API failures (401, 404, 429, etc.)
- Network connection error detection
- Empty response handling
- Git repository availability checks

## Important Notes

- The extension requires VS Code 1.80.0 or higher
- Uses webpack for bundling with ts-loader for TypeScript compilation
- Target is Node.js environment (VS Code extension host)
- Strict TypeScript configuration is enabled
- ESLint rules enforce code quality (camelCase, semicolons, etc.)
- The extension bundle is output to `dist/extension.js`