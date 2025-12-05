#!/usr/bin/env node
/**
 * Test script to verify staged-changes-based repository selection
 *
 * This script simulates the VS Code Git API to test the new repository selection logic
 */

const fs = require('fs');
const path = require('path');

// Mock Git API structure
class MockRepository {
  constructor(rootPath, hasStagedChanges = false) {
    this.rootUri = { fsPath: rootPath };
    this._hasStagedChanges = hasStagedChanges;
    this.inputBox = { value: '' };
  }

  async diff(staged) {
    if (staged && this._hasStagedChanges) {
      return 'diff --git a/test.txt b/test.txt\n+test content';
    }
    return '';
  }
}

class MockGitAPI {
  constructor(repositories) {
    this.repositories = repositories;
  }
}

// Test the new logic
async function testRepositorySelection() {
  console.log('Testing staged-changes-based repository selection...\n');

  // Test Case 1: Single repository with staged changes
  console.log('Test Case 1: Single repository with staged changes');
  const repo1 = new MockRepository('/project1', true);
  const gitAPI1 = new MockGitAPI([repo1]);

  // Simulate the new function
  const repoWithStagedChanges1 = await getRepositoryWithStagedChanges(gitAPI1);
  console.log('Result:', repoWithStagedChanges1 ? repoWithStagedChanges1.rootUri.fsPath : 'null');
  console.log('Expected: /project1\n');

  // Test Case 2: Multiple repositories, one with staged changes
  console.log('Test Case 2: Multiple repositories, one with staged changes');
  const repo2a = new MockRepository('/project2a', false);
  const repo2b = new MockRepository('/project2b', true);
  const repo2c = new MockRepository('/project2c', false);
  const gitAPI2 = new MockGitAPI([repo2a, repo2b, repo2c]);

  const repoWithStagedChanges2 = await getRepositoryWithStagedChanges(gitAPI2);
  console.log('Result:', repoWithStagedChanges2 ? repoWithStagedChanges2.rootUri.fsPath : 'null');
  console.log('Expected: /project2b\n');

  // Test Case 3: Multiple repositories with staged changes (edge case)
  console.log('Test Case 3: Multiple repositories with staged changes');
  const repo3a = new MockRepository('/project3a', true);
  const repo3b = new MockRepository('/project3b', true);
  const gitAPI3 = new MockGitAPI([repo3a, repo3b]);

  const repoWithStagedChanges3 = await getRepositoryWithStagedChanges(gitAPI3);
  console.log('Result:', repoWithStagedChanges3 ? repoWithStagedChanges3.rootUri.fsPath : 'null');
  console.log('Expected: null (should show warning)\n');

  // Test Case 4: No repositories with staged changes
  console.log('Test Case 4: No repositories with staged changes');
  const repo4a = new MockRepository('/project4a', false);
  const repo4b = new MockRepository('/project4b', false);
  const gitAPI4 = new MockGitAPI([repo4a, repo4b]);

  const repoWithStagedChanges4 = await getRepositoryWithStagedChanges(gitAPI4);
  console.log('Result:', repoWithStagedChanges4 ? repoWithStagedChanges4.rootUri.fsPath : 'null');
  console.log('Expected: null (should fall back to other methods)\n');
}

// Simulate the new function from multi-repo-support.ts
async function getRepositoryWithStagedChanges(gitAPI) {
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
    return null;
  }

  // No repositories have staged changes
  console.log('No repositories have staged changes');
  return null;
}

// Simulate the hasStagedChanges function
async function hasStagedChanges(repo) {
  try {
    const diff = await repo.diff(true); // true for staged changes
    return diff && diff.length > 0;
  } catch (error) {
    console.error(`Error checking staged changes for ${repo.rootUri.fsPath}:`, error);
    return false;
  }
}

// Run the tests
testRepositorySelection().catch(console.error);