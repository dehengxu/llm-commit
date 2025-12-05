# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-12-05

### Added

#### Smart Repository Detection (Major Feature)

- **Multi-repository support**: LLM Commit now automatically detects which repository you're currently working on in the Source Control panel
- **Intelligent selection**: Uses staged changes as a reliable indicator of the currently selected repository (since VS Code only shows staged changes for the active repository)
- **Seamless workflow**: No need for manual repository selection or popup dialogs in most cases
- **Automatic fallback**: Gracefully handles edge cases with smart fallback mechanisms

#### Implementation Details

- New function `getRepositoryWithStagedChanges()` to detect repositories with staged changes
- Updated repository selection priority:
  1. Repository with staged changes (new first priority)
  2. Active editor's repository
  3. Single repository shortcut
  4. Manual selection picker
- Added comprehensive error handling for edge cases

#### Documentation

- Added implementation documentation: [05-staged-changes-implementation.md](05-staged-changes-implementation.md)
- Added quick start guide: [06-quick-guide-staged-changes.md](06-quick-guide-staged-changes.md)
- Updated README.md with multi-repository usage instructions
- Created test script to verify staged changes detection logic

### Technical Details

- Zero configuration required - feature works automatically
- Minimal performance impact - only checks staged changes when generating messages
- Backward compatible - single-repository workflows unchanged
- Proper TypeScript typing and error handling

### Known Limitations

- When multiple repositories have staged changes simultaneously, falls back to manual selection
- Requires staged changes to be present for automatic detection (otherwise uses original logic)

## [0.0.9] - 2025-07-27

### Added

- Initial extension setup
- Basic LLM integration with OpenAI-compatible APIs
- Support for LM Studio, Ollama, OpenAI, and custom endpoints
- Source Control panel integration
- Configuration options for API URL, model, and prompt templates

### Fixed

- Fixed packaging error by adding `activationEvents` property to package.json