# LLM Commit - 基于 Staged Changes 的智能仓库选择

## 新功能简介

LLM Commit 现在支持智能检测您在 SCM 面板中当前操作的仓库！无需手动选择，自动为您生成正确的提交信息。

## 使用方法

### 单仓库操作

1. 在 SCM 面板中查看您的仓库
2. 添加文件到暂存区（`git add`）
3. 点击 LLM Commit 生成按钮
4. 自动生成提交信息 ✨

### 多仓库操作

1. **选择仓库**：在 SCM 面板下拉菜单中切换到您要操作的仓库
2. **添加文件**：`git add` 您的更改（此时 staged changes 只显示选中仓库的）
3. **生成信息**：点击 LLM Commit 按钮，自动识别并生成 ✨

## 工作原理

VS Code 只显示**当前选中仓库**的 staged changes。LLM Commit 利用这一特性：

- 检测哪个仓库有 staged changes → 确定当前操作的仓库
- 自动选择该仓库 → 生成对应的提交信息

## 示例场景

```
场景：您有 3 个仓库在项目中

┌─ Source Control ────────────────────┐
│ my-project-frontend ▼ (selected)    │
│ ├─ Staged Changes                     │
│ │  ✓ src/app.js                     │
│ └─ Changes                           │
│    ✗ package.json                   │
│                                     │
│ my-project-api                       │
│ └─ No staged changes                │
└─────────────────────────────────────┘

→ LLM Commit 自动检测到 my-project-frontend 有 staged changes
→ 为 my-project-frontend 生成提交信息
```

## 自动回退

如果没有 staged changes，系统会自动：

1. 检查当前活动的编辑器文件所在仓库
2. 如果只有一个仓库，直接使用
3. 如果有多个仓库，显示选择器

## 注意事项

- **多仓库都有 staged changes**：会显示提示并要求手动选择
- **没有 staged changes**：自动回退到原有逻辑
- **首次使用**：确保已在 SCM 面板中选择了正确的仓库

## 配置

无需额外配置！该功能自动启用。

## 故障排除

### Q: 为什么没有自动检测到我的仓库？
A: 确保您已：
1. 在 SCM 面板中选择了正确的仓库
2. 有文件被添加到暂存区（staged changes）

### Q: 如何手动选择仓库？
A: 如果自动检测失败，系统会自动显示仓库选择器。

### Q: 支持多少个仓库？
A: 支持任意数量的仓库，智能检测算法会正确处理。

## 更新日志

- **v0.1.0**: 新增基于 staged changes 的智能仓库选择
- 提升多仓库工作区的用户体验
- 减少手动选择的需要