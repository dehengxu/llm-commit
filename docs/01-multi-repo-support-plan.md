# 多仓库支持改进方案

## 问题分析

当前实现仅支持 VS Code workspace 中的第一个仓库，这在多根工作区场景下会限制用户只能为第一个仓库生成提交消息。

## 改进方案

### 方案一：基于活动文件自动选择仓库（推荐）

1. 获取当前活动的文本编辑器
2. 根据活动文件的 URI 找到对应的 Git 仓库
3. 如果没有活动编辑器，回退到第一个仓库或显示选择器

### 方案二：仓库选择器

1. 当检测到多个仓库时，显示快速选择器让用户选择目标仓库
2. 记住用户的选择，直到切换活动文件

### 方案三：SCM 面板集成

1. 为每个仓库在 SCM 面板中提供独立的生成按钮
2. 根据点击的按钮确定目标仓库

## 实现细节

### 关键函数改进

```typescript
async function getTargetRepository(gitAPI: any): Promise<any> {
  // 1. 尝试获取活动编辑器对应的仓库
  const activeEditor = vscode.window.activeTextEditor;
  if (activeEditor) {
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(activeEditor.document.uri);
    if (workspaceFolder) {
      const targetRepo = gitAPI.repositories.find((repo: any) =>
        repo.rootUri.fsPath === workspaceFolder.uri.fsPath
      );
      if (targetRepo) {
        return targetRepo;
      }
    }
  }

  // 2. 如果只有一个仓库，直接返回
  if (gitAPI.repositories.length === 1) {
    return gitAPI.repositories[0];
  }

  // 3. 多个仓库时显示选择器
  if (gitAPI.repositories.length > 1) {
    const selected = await vscode.window.showQuickPick(
      gitAPI.repositories.map((repo: any) => ({
        label: path.basename(repo.rootUri.fsPath),
        description: repo.rootUri.fsPath,
        repo: repo
      })),
      {
        placeHolder: 'Select repository for commit message generation'
      }
    );
    return selected?.repo;
  }

  return null;
}
```

### 命令处理流程改进

1. 获取 Git API
2. 获取目标仓库（新逻辑）
3. 获取该仓库的暂存区 diff
4. 生成提交消息
5. 填充到对应仓库的 inputBox

## 兼容性考虑

- 保持向后兼容：单仓库工作区行为不变
- 性能优化：缓存仓库选择结果，避免频繁选择
- 用户体验：提供清晰的仓库标识和路径信息

## 测试场景

1. 单仓库工作区
2. 多仓库工作区（不同文件夹）
3. 多仓库工作区（嵌套文件夹）
4. 没有打开文件的情况
5. 切换活动文件的情况

## 实现优先级

1. 第一阶段：实现基于活动文件的自动选择
2. 第二阶段：添加仓库选择器作为后备方案
3. 第三阶段：优化 SCM 面板集成（可选）