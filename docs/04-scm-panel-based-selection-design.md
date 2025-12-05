# SCM 面板选择感知的仓库检测设计方案

## 当前问题

当前实现存在以下问题：
1. 当用户点击 SCM 面板中的按钮时，无法确定用户当前在操作哪个仓库
2. 只能依赖活动文件或弹出选择器，用户体验不佳
3. 在多仓库工作区中，用户希望点击哪个仓库的按钮就为哪个仓库生成提交信息

## 设计目标

1. **感知 SCM 面板选择**：自动检测用户在 SCM 面板中当前操作的仓库
2. **无缝体验**：无需弹出选择器，无需依赖活动文件
3. **直观行为**：点击哪个仓库的按钮，就为哪个仓库生成提交信息

## 技术方案

### 方案概述

VS Code 的 SCM 面板在渲染时，每个仓库的标题栏按钮都会带上特定的上下文信息。我们可以利用这些信息来确定当前操作的仓库。

### 具体实现

#### 1. 修改菜单配置

更新 `package.json` 中的菜单配置，添加更多上下文信息：

```json
"menus": {
  "scm/title": [
    {
      "command": "llm-commit.generate",
      "when": "scmProvider == git",
      "group": "navigation"
    }
  ],
  "scm/resourceGroup/context": [
    {
      "command": "llm-commit.generate",
      "when": "scmProvider == git",
      "group": "1_modification"
    }
  ]
}
```

#### 2. 使用参数化命令

修改命令定义，使其可以接受参数：

```json
"commands": [
  {
    "command": "llm-commit.generate",
    "title": "LLM Commit: Generate Message",
    "icon": "$(sparkle)",
    "enablement": "scmProvider == git"
  }
]
```

#### 3. 实现参数化命令处理器

在 `extension.ts` 中修改命令处理器，使其能够接收 SCM 资源作为参数：

```typescript
vscode.commands.registerCommand(
  "llm-commit.generate",
  async (scmResource: vscode.SourceControlResourceGroup | undefined) => {
    // 从参数或上下文获取仓库信息
    const targetRepo = await getTargetRepositoryFromSCM(scmResource);
    // ... 其余逻辑
  }
)
```

#### 4. 实现 SCM 仓库检测函数

创建新的函数来从 SCM 上下文获取仓库：

```typescript
async function getTargetRepositoryFromSCM(
  scmContext: vscode.SourceControlResourceGroup | undefined,
  gitAPI: any
): Promise<any> {

  // 1. 如果有点击的 SCM 资源，直接获取其所属仓库
  if (scmContext && scmContext.resourceStates && scmContext.resourceStates.length > 0) {
    const firstResource = scmContext.resourceStates[0];
    if (firstResource.resourceUri) {
      // 根据资源 URI 找到对应的仓库
      for (const repo of gitAPI.repositories) {
        if (firstResource.resourceUri.fsPath.startsWith(repo.rootUri.fsPath)) {
          return repo;
        }
      }
    }
  }

  // 2. 尝试获取当前活动的 SCM 资源
  const activeResource = getActiveSCMResource();
  if (activeResource) {
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(activeResource);
    if (workspaceFolder) {
      const targetRepo = gitAPI.repositories.find((repo: any) =>
        repo.rootUri.fsPath === workspaceFolder.uri.fsPath
      );
      if (targetRepo) {
        return targetRepo;
      }
    }
  }

  // 3. 回退到原有多仓库选择逻辑
  return await getTargetRepository(gitAPI);
}
```

#### 5. 获取活动 SCM 资源

```typescript
function getActiveSCMResource(): vscode.Uri | undefined {
  // 获取当前 SCM 视图中选中的资源
  const scmView = vscode.window.createTreeView('scm', {
    treeDataProvider: {
      getChildren: () => [],
      getTreeItem: () => ({})
    }
  });

  // 注意：VS Code 目前没有直接 API 获取 SCM 面板选择
  // 需要通过其他方式，如监听选择变化事件
  return undefined;
}
```

### 替代方案：使用 SCM 视图状态

如果直接获取 SCM 选择有困难，可以考虑以下替代方案：

#### 方案 A：监听 SCM 选择变化

```typescript
let lastActiveRepository: any = null;

// 监听 SCM 视图变化
vscode.window.onDidChangeActiveTextEditor(() => {
  // 更新最后活动的仓库
  updateLastActiveRepository();
});

// 在命令执行时使用最后活动的仓库
async function getTargetRepositoryFromLastActive(gitAPI: any): Promise<any> {
  if (lastActiveRepository) {
    return lastActiveRepository;
  }
  return await getTargetRepository(gitAPI);
}
```

#### 方案 B：使用 URI 参数

修改命令注册，使其在 SCM 上下文中传递 URI：

```typescript
// 注册命令时添加参数支持
vscode.commands.executeCommand('setContext', 'llm-commit.scmResource', resource);

// 在命令中获取上下文
const scmResource = await vscode.commands.executeCommand('getContext', 'llm-commit.scmResource');
```

#### 方案 C：多按钮方案

为每个仓库动态注册独立的命令：

```typescript
// 为每个仓库注册独立命令
gitAPI.repositories.forEach((repo, index) => {
  const commandId = `llm-commit.generate.repo${index}`;

  vscode.commands.registerCommand(commandId, async () => {
    await generateCommitMessageForRepository(repo);
  });
});
```

## 推荐实现

综合考虑 VS Code API 的限制和用户体验，推荐采用以下混合方案：

1. **主要方案**：使用参数化命令，尝试从 SCM 上下文获取资源
2. **回退方案**：使用最后活动文件检测
3. **最终回退**：显示仓库选择器

## 实现步骤

1. 修改 `package.json` 中的命令和菜单配置
2. 更新命令处理器以接收 SCM 上下文参数
3. 实现 `getTargetRepositoryFromSCM` 函数
4. 测试多仓库场景下的行为
5. 优化用户体验和错误处理

## 测试验证

### 测试场景

1. **单仓库场景**：确保行为不变
2. **多仓库场景**：
   - 点击 SCM 面板中的按钮，验证为正确仓库生成
   - 切换不同仓库，验证选择跟随变化
   - 关闭所有 SCM 面板，验证回退行为

2. **边界情况**：
   - 无 SCM 上下文时的处理
   - 多个 SCM 提供程序时的行为
   - 仓库状态变化时的响应

## 注意事项

1. VS Code 的 SCM API 可能有限制，需要做好回退处理
2. 保持向后兼容性，不影响单仓库用户
3. 性能考虑，避免频繁扫描仓库状态
4. 用户反馈，提供清晰的错误提示

## 后续优化

1. 监听 SCM 选择变化，实时更新目标仓库
2. 提供设置选项，让用户选择偏好行为
3. 支持 SCM 面板中的右键菜单
4. 优化多仓库工作区的整体体验

这个设计方案旨在提供更直观、更符合用户直觉的多仓库支持，让用户在 SCM 面板中的操作直接作用于对应的仓库。,4. 优化多仓库工作区的整体体验

这个设计方案旨在提供更直观、更符合用户直觉的多仓库支持，让用户在 SCM 面板中的操作直接作用于对应的仓库。