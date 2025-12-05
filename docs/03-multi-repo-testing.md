# 多仓库支持功能测试文档

## 测试环境准备

### 1. 创建测试工作区

创建包含多个 Git 仓库的测试工作区：

```bash
# 创建工作区目录
mkdir -p ~/test-workspace
cd ~/test-workspace

# 创建多个测试仓库
mkdir project-a project-b project-c

# 初始化 Git 仓库
cd project-a
git init
echo "# Project A" > README.md
git add README.md
git commit -m "Initial commit for project A"

cd ../project-b
git init
echo "# Project B" > README.md
git add README.md
git commit -m "Initial commit for project B"

cd ../project-c
git init
echo "# Project C" > README.md
git add README.md
git commit -m "Initial commit for project C"
```

### 2. 创建 VS Code 工作区文件

创建 `~/test-workspace/test-workspace.code-workspace`：

```json
{
  "folders": [
    {
      "path": "./project-a"
    },
    {
      "path": "./project-b"
    },
    {
      "path": "./project-c"
    }
  ],
  "settings": {
    "llm-commit.provider": "lm-studio"
  }
}
```

## 测试场景

### 场景 1：基于活动文件自动选择仓库

1. 打开测试工作区
2. 在 VS Code 中打开 `project-a/src/main.js` 文件
3. 修改文件并暂存更改
4. 点击 SCM 面板的生成按钮
5. **预期结果**：只为 project-a 生成提交消息

### 场景 2：多仓库选择器

1. 关闭所有打开的文件（Ctrl+W 多次）
2. 确保没有活动编辑器
3. 点击 SCM 面板的生成按钮
4. **预期结果**：显示仓库选择器，列出所有三个仓库
5. 选择 project-b
6. **预期结果**：为选中的仓库生成提交消息

### 场景 3：单仓库工作区（回归测试）

1. 打开单个仓库文件夹（不是工作区）
2. 进行更改并暂存
3. 点击生成按钮
4. **预期结果**：正常工作，不需要选择仓库

### 场景 4：嵌套仓库结构

1. 创建嵌套仓库结构：
   ```bash
   mkdir -p nested-workspace/main-project/sub-project
   cd nested-workspace/main-project
   git init
   cd sub-project
   git init
   ```
2. 将两个仓库都添加到工作区
3. 测试文件活动检测是否能正确识别所属仓库

## 验证步骤

### 1. 查看控制台输出

打开 VS Code 开发者工具（Help > Toggle Developer Tools），在 Console 中应该看到：

```
Found repository for active editor: /path/to/project
Only one repository found: /path/to/repo
Multiple repositories found, showing picker...
User selected repository: /path/to/selected/repo
```

### 2. 验证 SCM 面板集成

确保生成的提交消息出现在正确的仓库的提交消息输入框中。

### 3. 测试错误处理

- 在没有 Git 仓库的文件夹中测试
- 在没有暂存更改的仓库中测试
- 在取消仓库选择器时测试

## 性能考虑

- 仓库选择结果应该被缓存，避免频繁弹出选择器
- 活动文件检测应该快速响应
- 大型工作区（10+ 仓库）的选择器性能

## 已知限制

1. 如果同一个文件被多个仓库跟踪（不太可能），只会选择第一个匹配的仓库
2. 对于子模块，可能需要特殊处理
3. 符号链接的仓库路径可能无法正确识别

## 调试技巧

1. 在代码中添加更多 console.log 语句
2. 使用 VS Code 的 "Git: Show Git Output" 命令查看 Git 操作日志
3. 检查 "Developer: Show Logs..." 中的扩展主机日志

## 自动化测试思路

虽然 VS Code 扩展测试比较复杂，但可以考虑：

1. 创建模拟的 Git API 对象
2. 测试仓库选择逻辑
3. 测试 URI 匹配算法
4. 验证错误处理路径