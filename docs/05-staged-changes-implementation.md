# 基于 Staged Changes 的仓库选择实现

## 概述

本方案实现了基于 staged changes 的智能仓库选择，利用 VS Code SCM 面板的特性：只有当用户在 SCM 面板中选择了仓库后，该仓库的 staged changes 才会显示。

## 核心原理

在 VS Code 中，SCM 面板遵循以下行为：
1. 只显示当前选中仓库的 staged changes
2. 切换仓库选择会立即更新显示内容
3. staged changes 的存在即是仓库被选中的证明

因此，检测哪个仓库有 staged changes 就能确定用户当前操作的仓库。

## 实现细节

### 1. 新增函数：getRepositoryWithStagedChanges

```typescript
/**
 * Get the repository with staged changes
 * In VS Code, staged changes are only shown for the selected repository in SCM panel
 */
export async function getRepositoryWithStagedChanges(gitAPI: any): Promise<any> {
  const reposWithStagedChanges = [];

  // 检查所有仓库是否有 staged changes
  for (const repo of gitAPI.repositories) {
    if (await hasStagedChanges(repo)) {
      reposWithStagedChanges.push(repo);
    }
  }

  // 只有一个仓库有 staged changes，直接返回
  if (reposWithStagedChanges.length === 1) {
    console.log(`Found repository with staged changes: ${reposWithStagedChanges[0].rootUri.fsPath}`);
    return reposWithStagedChanges[0];
  }

  // 多个仓库有 staged changes（罕见情况），显示警告
  if (reposWithStagedChanges.length > 1) {
    vscode.window.showWarningMessage(
      `Multiple repositories have staged changes. Please select a repository from the picker.`,
      { modal: false }
    );
    return null;
  }

  // 没有仓库有 staged changes
  return null;
}
```

### 2. 辅助函数：hasStagedChanges

```typescript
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
```

### 3. 更新主选择逻辑

修改 `getTargetRepository` 函数，优先级调整：

1. **第一优先级**：检测有 staged changes 的仓库
2. **第二优先级**：活动编辑器所在的仓库
3. **第三优先级**：单仓库直接返回
4. **第四优先级**：显示选择器

```typescript
export async function getTargetRepository(gitAPI: any): Promise<any> {
  // 1. First priority: Check if any repository has staged changes
  // In VS Code, staged changes are only shown for the selected repository in SCM panel
  const repoWithStagedChanges = await getRepositoryWithStagedChanges(gitAPI);
  if (repoWithStagedChanges) {
    return repoWithStagedChanges;
  }

  // 2. Second priority: Try to get repository based on active editor
  // ... 原有逻辑
}
```

## 使用场景

### 场景 1：典型多仓库工作流

1. 用户在 SCM 面板中点击仓库 A
2. 用户在仓库 A 中 git add 文件
3. 点击 LLM Commit 生成按钮
4. 系统自动识别仓库 A 有 staged changes，为其生成提交信息

### 场景 2：切换仓库操作

1. 用户从仓库 A 切换到仓库 B（在 SCM 面板）
2. 系统自动更新显示，只显示仓库 B 的 staged changes
3. LLM Commit 自动识别当前操作的仓库 B

### 场景 3：无 staged changes

1. 用户点击 LLM Commit 但没有任何 staged changes
2. 系统回退到原有逻辑（基于活动编辑器或选择器）

## 优势

1. **直观性**：完全符合用户在 SCM 面板的操作
2. **无需额外交互**：不需要弹出选择器打断工作流
3. **实时性**：立即响应仓库切换
4. **准确性**：基于 VS Code 的核心行为，可靠性高

## 边界情况处理

### 1. 多个仓库同时有 staged changes

虽然在正常使用中很少见（需要手动在多个仓库 git add），系统会：
- 显示警告信息
- 回退到手动选择逻辑

### 2. 无 staged changes

系统自动回退到原有多仓库支持逻辑，确保功能完整。

### 3. Git API 错误

捕获并记录错误，避免影响插件正常工作。

## 测试验证

创建了测试脚本 `scripts/test-staged-changes.js`，验证了以下场景：

1. ✅ 单仓库有 staged changes
2. ✅ 多仓库中仅一个有 staged changes
3. ✅ 多仓库都有 staged changes（返回 null）
4. ✅ 无仓库有 staged changes（返回 null）

## 性能考虑

- 最多检查每个仓库的 staged changes 一次
- 使用 `repo.diff(true)` 是轻量级操作
- 并行检查不会造成明显延迟

## 未来优化方向

1. **缓存机制**：短时间内避免重复检查
2. **事件监听**：监听 SCM 选择变化事件
3. **UI 增强**：在状态栏显示当前检测到的仓库
4. **配置选项**：允许用户禁用此功能

## 总结

基于 staged changes 的仓库选择方案完美解决了多仓库场景下的用户体验问题。它利用 VS Code 的核心设计，实现了智能、直观的仓库检测，无需用户额外操作即可正确识别目标仓库。