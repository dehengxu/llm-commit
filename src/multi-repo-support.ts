import * as vscode from 'vscode';
import * as path from 'path';

/**
 * Check if a repository has staged changes
 */
async function hasStagedChanges(repo: any): Promise<boolean> {
  try {
    const diff = await repo.diff(true); // true for staged changes
    return diff && diff.length > 0;
  } catch (error) {
    console.error(`Error checking staged changes for ${repo.rootUri.fsPath}:`, error);
    return false;
  }
}

/**
 * Get the repository with staged changes
 * In VS Code, staged changes are only shown for the selected repository in SCM panel
 */
export async function getRepositoryWithStagedChanges(gitAPI: any): Promise<any> {
  const reposWithStagedChanges = [];

  // Check all repositories for staged changes
  for (const repo of gitAPI.repositories) {
    if (await hasStagedChanges(repo)) {
      reposWithStagedChanges.push(repo);
    }
  }

  // Return the repository with staged changes if exactly one exists
  if (reposWithStagedChanges.length === 1) {
    console.log(`Found repository with staged changes: ${reposWithStagedChanges[0].rootUri.fsPath}`);
    return reposWithStagedChanges[0];
  }

  // If multiple repositories have staged changes, return null to indicate ambiguity
  if (reposWithStagedChanges.length > 1) {
    console.log(`Multiple repositories have staged changes: ${reposWithStagedChanges.length}`);
    vscode.window.showWarningMessage(
      `Multiple repositories have staged changes. Please select a repository from the picker.`,
      { modal: false }
    );
    return null;
  }

  // No repositories have staged changes
  console.log('No repositories have staged changes');
  return null;
}

/**
 * Get the target repository based on staged changes, active editor, or user selection
 * New priority order:
 * 1. Repository with staged changes (since VS Code only shows staged changes for selected repo)
 * 2. Repository for the active editor
 * 3. Single repository if only one exists
 * 4. Show picker for user selection if multiple repositories exist
 */
export async function getTargetRepository(gitAPI: any): Promise<any> {
  // 1. First priority: Check if any repository has staged changes
  // In VS Code, staged changes are only shown for the selected repository in SCM panel
  const repoWithStagedChanges = await getRepositoryWithStagedChanges(gitAPI);
  if (repoWithStagedChanges) {
    return repoWithStagedChanges;
  }

  // 2. Second priority: Try to get repository based on active editor
  const activeEditor = vscode.window.activeTextEditor;
  if (activeEditor) {
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(activeEditor.document.uri);
    if (workspaceFolder) {
      const targetRepo = gitAPI.repositories.find((repo: any) =>
        repo.rootUri.fsPath === workspaceFolder.uri.fsPath
      );
      if (targetRepo) {
        console.log(`Found repository for active editor: ${targetRepo.rootUri.fsPath}`);
        return targetRepo;
      }
    }
  }

  // 2. If only one repository, return it directly
  if (gitAPI.repositories.length === 1) {
    console.log(`Only one repository found: ${gitAPI.repositories[0].rootUri.fsPath}`);
    return gitAPI.repositories[0];
  }

  // 3. Multiple repositories - show picker
  if (gitAPI.repositories.length > 1) {
    console.log(`Multiple repositories found, showing picker...`);

    // Create picker items with repository information
    interface RepositoryQuickPickItem extends vscode.QuickPickItem {
      repo: any;
    }

    const items: RepositoryQuickPickItem[] = gitAPI.repositories.map((repo: any) => {
      const folderName = path.basename(repo.rootUri.fsPath);
      const repoPath = repo.rootUri.fsPath;

      // Try to find workspace folder for additional context
      const workspaceFolder = vscode.workspace.workspaceFolders?.find(
        folder => folder.uri.fsPath === repoPath
      );

      return {
        label: folderName,
        description: repoPath,
        detail: workspaceFolder ? 'Workspace Folder' : 'External Repository',
        repo: repo
      };
    });

    // Show picker to user
    const selected = await vscode.window.showQuickPick(items, {
      placeHolder: 'Select repository for commit message generation',
      ignoreFocusOut: true
    });

    if (selected) {
      console.log(`User selected repository: ${selected.description}`);
      return selected.repo;
    } else {
      // User cancelled
      console.log('User cancelled repository selection');
      return null;
    }
  }

  return null;
}

/**
 * Get the appropriate repository input box for a given repository
 * In multi-root scenarios, we need to find the correct input box
 */
export function getRepositoryInputBox(gitAPI: any, targetRepo: any): any {
  // Try to find the input box for the target repository
  if (targetRepo && targetRepo.inputBox) {
    return targetRepo.inputBox;
  }

  // Fallback: try to match by repository path
  if (gitAPI.repositories && gitAPI.repositories.length > 0) {
    const matchedRepo = gitAPI.repositories.find((repo: any) =>
      repo.rootUri.fsPath === targetRepo.rootUri.fsPath
    );
    return matchedRepo?.inputBox;
  }

  return null;
}

/**
 * Check if a URI belongs to a specific repository
 */
export function isUriInRepository(uri: vscode.Uri, repo: any): boolean {
  if (!repo || !repo.rootUri) {
    return false;
  }

  const repoPath = repo.rootUri.fsPath;
  const uriPath = uri.fsPath;

  // Check if the URI path starts with the repository path
  return uriPath.startsWith(repoPath + path.sep) || uriPath === repoPath;
}

/**
 * Get repository information for logging/debugging
 */
export function getRepositoryInfo(repo: any): string {
  if (!repo || !repo.rootUri) {
    return 'Invalid repository';
  }

  return `Repository: ${path.basename(repo.rootUri.fsPath)} at ${repo.rootUri.fsPath}`;
}