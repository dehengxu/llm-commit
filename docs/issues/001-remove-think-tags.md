# Issue #001: 移除 LLM 思考标签

## 问题描述

**发现时间**: 2026-03-23
**严重程度**: 中等
**影响范围**: 使用 MiniMax、DeepSeek 等模型的用户

### 现象

使用 MiniMax API 返回到 XCommit 中的提交信息包含 `<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
**CWE-96**: Failure to Sanitize or Improperly Sanitize Whitespace in Output ('Whitespace Injection')
**CWE-97**: Improper Neutralization of Special Elements used in a Configuration File ('Configuration Injection')
**CWE-98**: Failure to Sanitize or Improperly Sanitize Comments in Output ('Comment Injection')
**CWE-99**: Failure to Sanitize or Improperly Sanitize Resource Identifiers in Output ('Resource Injection')
**CWE-100**: Improper Neutralization of Special Elements used in a Command ('Command Injection')
**CWE-101**: Failure to Sanitize or Improperly Sanitize Data Structure Elements in Output ('Data Structure Injection')
**CWE-102**: Failure to Sanitize or Improperly Sanitize Data Types in Output ('Type Injection')
**CWE-103**: Failure to Sanitize or Improperly Sanitize Data Values in Output ('Value Injection')
**CWE-104**: Failure to Sanitize or Improperly Sanitize Environment Variables in Output ('Environment Variable Injection')
**CWE-105**: Failure to Sanitize or Improperly Sanitize File Names in Output ('File Name Injection')
**CWE-106**: Failure to Sanitize or Improperly Sanitize File Paths in Output ('Path Injection')
**CWE-107**: Failure to Sanitize or Improperly Sanitize Input Names in Output ('Input Name Injection')
**CWE-108**: Failure to Sanitize or Improperly Sanitize Input Values in Output ('Input Value Injection')
**CWE-109**: Failure to Sanitize or Improperly Sanitize Output Values in Output ('Output Value Injection')
**CWE-110**: Failure to Sanitize or Improperly Sanitize Parameter Names in Output ('Parameter Name Injection')
**CWE-111**: Failure to Sanitize or Improperly Sanitize Parameter Values in Output ('Parameter Value Injection')
**CWE-112**: Failure to Sanitize or Improperly Sanitize Query String Values in Output ('Query String Injection')
**CWE-113**: Failure to Sanitize or Improperly Sanitize Request Headers in Output ('Header Injection')
**CWE-114**: Failure to Sanitize or Improperly Sanitize Response Headers in Output ('Header Injection')
**CWE-115**: Failure to Sanitize or Improperly Sanitize Session Identifiers in Output ('Session ID Injection')
**CWE-116**: Improper Neutralization of Special Elements used in an Encoding ('Encoding Injection')
**CWE-117**: Failure to Sanitize or Improperly Sanitize Log Messages in Output ('Log Injection')
**CWE-118**: Failure to Sanitize or Improperly Sanitize Memory Locations in Output ('Memory Injection')
**CWE-119**: Improper Neutralization of Special Elements used in a Memory Operation ('Buffer Overflow')
**CWE-120**: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')
**CWE-121**: Stack-based Buffer Overflow
**CWE-122**: Heap-based Buffer Overflow
**CWE-123**: Buffer Overflow via Environment Variable
**CWE-124**: Buffer Underflow
**CWE-125**: Out-of-bounds Read
**CWE-126**: Buffer Over-read
**CWE-127**: Buffer Under-read
**CWE-128**: Arithmetic Wrap-around Error
**CWE-129**: Improper Validation of Array Index
**CWE-130**: Improper Validation of Array Index with Correct Data Type but Incorrect Size
**CWE-131**: Incorrect Calculation of Buffer Size
**CWE-132**: Miscalculated Null Termination
**CWE-134**: Uncontrolled Format String
**CWE-135**: Incorrect Length Calculation
**CWE-136**: Improper Null Termination
**CWE-137**: Improper Null Termination in String Handling
**CWE-138**: Improper Neutralization of Special Elements
**CWE-139**: Improper Neutralization of Special Elements used in a Command ('Command Injection')
...
</thinkCommit message: Add SKU editor iOS development plan`

## 根本原因分析

### 7 次辩证分析

#### 分析 1: 问题现象确认
- 用户使用 MiniMax API 时，返回内容包含 `<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
**CWE-96**: Failure to Sanitize or Improperly Sanitize Whitespace in Output ('Whitespace Injection')
**CWE-97**: Improper Neutralization of Special Elements used in a Configuration File ('Configuration Injection')
**CWE-98**: Failure to Sanitize or Improperly Sanitize Comments in Output ('Comment Injection')
**CWE-99**: Failure to Sanitize or Improperly Sanitize Resource Identifiers in Output ('Resource Injection')
**CWE-100**: Improper Neutralization of Special Elements used in a Command ('Command Injection')
**CWE-101**: Failure to Sanitize or Improperly Sanitize Data Structure Elements in Output ('Data Structure Injection')
**CWE-102**: Failure to Sanitize or Improperly Sanitize Data Types in Output ('Type Injection')
**CWE-103**: Failure to Sanitize or Improperly Sanitize Data Values in Output ('Value Injection')
**CWE-104**: Failure to Sanitize or Improperly Sanitize Environment Variables in Output ('Environment Variable Injection')
**CWE-105**: Failure to Sanitize or Improperly Sanitize File Names in Output ('File Name Injection')
**CWE-106**: Failure to Sanitize or Improperly Sanitize File Paths in Output ('Path Injection')
**CWE-107**: Failure to Sanitize or Improperly Sanitize Input Names in Output ('Input Name Injection')
**CWE-108**: Failure to Sanitize or Improperly Sanitize Input Values in Output ('Input Value Injection')
**CWE-109**: Failure to Sanitize or Improperly Sanitize Output Values in Output ('Output Value Injection')
**CWE-110**: Failure to Sanitize or Improperly Sanitize Parameter Names in Output ('Parameter Name Injection')
**CWE-111**: Failure to Sanitize or Improperly Sanitize Parameter Values in Output ('Parameter Value Injection')
**CWE-112**: Failure to Sanitize or Improperly Sanitize Query String Values in Output ('Query String Injection')
**CWE-113**: Failure to Sanitize or Improperly Sanitize Request Headers in Output ('Header Injection')
**CWE-114**: Failure to Sanitize or Improperly Sanitize Response Headers in Output ('Header Injection')
**CWE-115**: Failure to Sanitize or Improperly Sanitize Session Identifiers in Output ('Session ID Injection')
**CWE-116**: Improper Neutralization of Special Elements used in an Encoding ('Encoding Injection')
**CWE-117**: Failure to Sanitize or Improperly Sanitize Log Messages in Output ('Log Injection')
**CWE-118**: Failure to Sanitize or Improperly Sanitize Memory Locations in Output ('Memory Injection')
**CWE-119**: Improper Neutralization of Special Elements used in a Memory Operation ('Buffer Overflow')
**CWE-120**: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')
**CWE-121**: Stack-based Buffer Overflow
**CWE-122**: Heap-based Buffer Overflow
**CWE-123**: Buffer Overflow via Environment Variable
**CWE-124**: Buffer Underflow
**CWE-125**: Out-of-bounds Read
**CWE-126**: Buffer Over-read
**CWE-127**: Buffer Under-read
**CWE-128**: Arithmetic Wrap-around Error
**CWE-129**: Improper Validation of Array Index
**CWE-130**: Improper Validation of Array Index with Correct Data Type but Incorrect Size
**CWE-131**: Incorrect Calculation of Buffer Size
**CWE-132**: Miscalculated Null Termination
**CWE-134**: Uncontrolled Format String
**CWE-135**: Incorrect Length Calculation
**CWE-136**: Improper Null Termination
**CWE-137**: Improper Null Termination in String Handling
**CWE-138**: Improper Neutralization of Special Elements
**CWE-139**: Improper Neutralization of Special Elements used in a Command ('Command Injection')` 标签
- 这是模型的"思考过程"，不应出现在最终输出中

#### 分析 2: 代码处理流程
查看 `src/extension.ts:198-211`，当前后处理逻辑：
1. `trim()` - 去除首尾空白
2. 去除引号包裹
3. 去除 "commit message:" 前缀
4. 去除 "message:" 前缀

**缺失**: 未处理 LLM 思考标签

#### 分析 3: 思考标签来源
不同 LLM 使用不同的思考标签格式：
- **MiniMax**: `<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
**CWE-96**: Failure to Sanitize or Improperly Sanitize Whitespace in Output ('Whitespace Injection')
**CWE-97**: Improper Neutralization of Special Elements used in a Configuration File ('Configuration Injection')
**CWE-98**: Failure to Sanitize or Improperly Sanitize Comments in Output ('Comment Injection')
**CWE-99**: Failure to Sanitize or Improperly Sanitize Resource Identifiers in Output ('Resource Injection')
**CWE-100**: Improper Neutralization of Special Elements used in a Command ('Command Injection')
**CWE-101**: Failure to Sanitize or Improperly Sanitize Data Structure Elements in Output ('Data Structure Injection')
**CWE-102**: Failure to Sanitize or Improperly Sanitize Data Types in Output ('Type Injection')
**CWE-103**: Failure to Sanitize or Improperly Sanitize Data Values in Output ('Value Injection')
**CWE-104**: Failure to Sanitize or Improperly Sanitize Environment Variables in Output ('Environment Variable Injection')
**CWE-105**: Failure to Sanitize or Improperly Sanitize File Names in Output ('File Name Injection')
**CWE-106**: Failure to Sanitize or Improperly Sanitize File Paths in Output ('Path Injection')
**CWE-107**: Failure to Sanitize or Improperly Sanitize Input Names in Output ('Input Name Injection')
**CWE-108**: Failure to Sanitize or Improperly Sanitize Input Values in Output ('Input Value Injection')
**CWE-109**: Failure to Sanitize or Improperly Sanitize Output Values in Output ('Output Value Injection')
**CWE-110**: Failure to Sanitize or Improperly Sanitize Parameter Names in Output ('Parameter Name Injection')
**CWE-111**: Failure to Sanitize or Improperly Sanitize Parameter Values in Output ('Parameter Value Injection')
**CWE-112**: Failure to Sanitize or Improperly Sanitize Query String Values in Output ('Query String Injection')
**CWE-113**: Failure to Sanitize or Improperly Sanitize Request Headers in Output ('Header Injection')
**CWE-114**: Failure to Sanitize or Improperly Sanitize Response Headers in Output ('Header Injection')
**CWE-115**: Failure to Sanitize or Improperly Sanitize Session Identifiers in Output ('Session ID Injection')
**CWE-116**: Improper Neutralization of Special Elements used in an Encoding ('Encoding Injection')
**CWE-117**: Failure to Sanitize or Improperly Sanitize Log Messages in Output ('Log Injection')
**CWE-118**: Failure to Sanitize or Improperly Sanitize Memory Locations in Output ('Memory Injection')
**CWE-119**: Improper Neutralization of Special Elements used in a Memory Operation ('Buffer Overflow')
**CWE-120**: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')
**CWE-121**: Stack-based Buffer Overflow
**CWE-122**: Heap-based Buffer Overflow
**CWE-123**: Buffer Overflow via Environment Variable
**CWE-124**: Buffer Underflow
**CWE-125**: Out-of-bounds Read
**CWE-126**: Buffer Over-read
**CWE-127**: Buffer Under-read
**CWE-128**: Arithmetic Wrap-around Error
**CWE-129**: Improper Validation of Array Index
**CWE-130**: Improper Validation of Array Index with Correct Data Type but Incorrect Size
**CWE-131**: Incorrect Calculation of Buffer Size
**CWE-132**: Miscalculated Null Termination
**CWE-134**: Uncontrolled Format String
**CWE-135**: Incorrect Length Calculation
**CWE-136**: Improper Null Termination
**CWE-137**: Improper Null Termination in String Handling
**CWE-138**: Improper Neutralization of Special Elements
**CWE-139**: Improper Neutralization of Special Elements used in a Command ('Command Injection')`...`...`
- **DeepSeek**: `<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
**CWE-96**: Failure to Sanitize or Improperly Sanitize Whitespace in Output ('Whitespace Injection')
**CWE-97**: Improper Neutralization of Special Elements used in a Configuration File ('Configuration Injection')
**CWE-98**: Failure to Sanitize or Improperly Sanitize Comments in Output ('Comment Injection')
**CWE-99**: Failure to Sanitize or Improperly Sanitize Resource Identifiers in Output ('Resource Injection')
**CWE-100**: Improper Neutralization of Special Elements used in a Command ('Command Injection')
**CWE-101**: Failure to Sanitize or Improperly Sanitize Data Structure Elements in Output ('Data Structure Injection')
**CWE-102**: Failure to Sanitize or Improperly Sanitize Data Types in Output ('Type Injection')
**CWE-103**: Failure to Sanitize or Improperly Sanitize Data Values in Output ('Value Injection')
**CWE-104**: Failure to Sanitize or Improperly Sanitize Environment Variables in Output ('Environment Variable Injection')
**CWE-105**: Failure to Sanitize or Improperly Sanitize File Names in Output ('File Name Injection')
**CWE-106**: Failure to Sanitize or Improperly Sanitize File Paths in Output ('Path Injection')
**CWE-107**: Failure to Sanitize or Improperly Sanitize Input Names in Output ('Input Name Injection')
**CWE-108**: Failure to Sanitize or Improperly Sanitize Input Values in Output ('Input Value Injection')
**CWE-109**: Failure to Sanitize or Improperly Sanitize Output Values in Output ('Output Value Injection')
**CWE-110**: Failure to Sanitize or Improperly Sanitize Parameter Names in Output ('Parameter Name Injection')
**CWE-111**: Failure to Sanitize or Improperly Sanitize Parameter Values in Output ('Parameter Value Injection')
**CWE-112**: Failure to Sanitize or Improperly Sanitize Query String Values in Output ('Query String Injection')
**CWE-113**: Failure to Sanitize or Improperly Sanitize Request Headers in Output ('Header Injection')
**CWE-114**: Failure to Sanitize or Improperly Sanitize Response Headers in Output ('Header Injection')
**CWE-115**: Failure to Sanitize or Improperly Sanitize Session Identifiers in Output ('Session ID Injection')
**CWE-116**: Improper Neutralization of Special Elements used in an Encoding ('Encoding Injection')
**CWE-117**: Failure to Sanitize or Improperly Sanitize Log Messages in Output ('Log Injection')
**CWE-118**: Failure to Sanitize or Improperly Sanitize Memory Locations in Output ('Memory Injection')
**CWE-119**: Improper Neutralization of Special Elements used in a Memory Operation ('Buffer Overflow')
**CWE-120**: Buffer Copy without Checking Size of Input ('Classic Buffer Overflow')
**CWE-121**: Stack-based Buffer Overflow
**CWE-122**: Heap-based Buffer Overflow
**CWE-123**: Buffer Overflow via Environment Variable
**CWE-124**: Buffer Underflow
**CWE-125**: Out-of-bounds Read
**CWE-126**: Buffer Over-read
**CWE-127**: Buffer Under-read
**CWE-128**: Arithmetic Wrap-around Error
**CWE-129**: Improper Validation of Array Index
**CWE-130**: Improper Validation of Array Index with Correct Data Type but Incorrect Size
**CWE-131**: Incorrect Calculation of Buffer Size
**CWE-132**: Miscalculated Null Termination
**CWE-134**: Uncontrolled Format String
**CWE-135**: Incorrect Length Calculation
**CWE-136**: Improper Null Termination
**CWE-137**: Improper Null Termination in String Handling
**CWE-138**: Improper Neutralization of Special Elements
**CWE-139**: Improper Neutralization of Special Elements used in a Command ('Command Injection')`...`...`
- **其他推理模型**: 可能有类似格式

#### 分析 4: 边界情况
1. 思考标签可能出现在开头、中间或结尾
2. 可能有多个思考块
3. 思考块内容可能包含换行符、特殊字符
4. 标签可能带有属性（如 `<think type="reasoning">`）

#### 分析 5: 正则表达式设计
需要使用非贪婪匹配和多行模式：
- 正则: `/<think[\s\S]*?<\/think>/g`
- `[\s\S]*?` 匹配任意字符（包括换行），非贪婪模式
- `g` 标志全局匹配所有思考块

#### 分析 6: 代码修改位置
文件: `src/extension.ts`
函数: `generateCommitMessage()`
行号: 198 之后（在获取 content 之后，其他处理之前）

#### 分析 7: 兼容性验证
- OpenAI: 不使用思考标签，无影响
- LM Studio: 取决于加载的模型，兼容
- Ollama: 取决于使用的模型，兼容
- Custom: 兼容所有模型

---

## 优化方案

### 修改文件
`src/extension.ts`

### 修改位置
第 198 行之后

### 修改内容

```typescript
// 当前代码 (第 198 行)
let generatedMessage = data.choices[0].message.content.trim();

// 新增: 移除 LLM 思考标签 (MiniMax, DeepSeek 等推理模型)
generatedMessage = generatedMessage.replace(/<think[\s\S]*?<\/think>/g, "").trim();

// 后续代码保持不变...
if (
  (generatedMessage.startsWith('"') && generatedMessage.endsWith('"')) ||
  ...
```

### 完整修改后的代码段

```typescript
let generatedMessage = data.choices[0].message.content.trim();

// 移除 LLM 思考标签 (MiniMax, DeepSeek 等推理模型)
generatedMessage = generatedMessage.replace(/<think[\s\S]*?<\/think>/g, "").trim();

if (
  (generatedMessage.startsWith('"') && generatedMessage.endsWith('"')) ||
  (generatedMessage.startsWith("'") && generatedMessage.endsWith("'"))
) {
  generatedMessage = generatedMessage.substring(
    1,
    generatedMessage.length - 1
  );
}

generatedMessage = generatedMessage.replace(/^commit message:/i, "").trim();
generatedMessage = generatedMessage.replace(/^message:/i, "").trim();
```

---

## 测试用例

### 测试 1: MiniMax 响应
**输入**:
```
<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
...
</thinkCommit message: Add SKU editor iOS development plan
```

**预期输出**:
```
Add SKU editor iOS development plan
```

### 测试 2: DeepSeek 响应
**输入**:
```
<think CRLF Sequences in Output ('CRLF Injection')
**CWE-95**: Failure to Sanitize or Improperly Sanitize Control Characters in Output ('Control Character Injection')
**CWE-96**: Failure to Sanitize or Improperly Sanitize Whitespace in Output ('Whitespace Injection')
...
</thinkCommit message: Update authentication logic
```

**预期输出**:
```
Update authentication logic
```

### 测试 3: OpenAI 响应（无思考标签）
**输入**:
```
Add new feature for user authentication
```

**预期输出**:
```
Add new feature for user authentication
```

### 测试 4: 多个思考块
**输入**:
```
<think CRLF Sequences in Output ('CRLF Injection')
First thought block
</thinkCommit message: Fix
<think CRLF Sequences in Output ('CRLF Injection')
Second thought block
</thinkCommit message: bug in login
```

**预期输出**:
```
Fix bug in login
```

---

## 状态

- [x] 问题分析完成
- [x] 代码修复
- [x] 编译验证
- [ ] 测试验证（用户需在实际环境测试）

## 修复记录

| 日期 | 操作 | 结果 |
|------|------|------|
| 2026-03-23 14:09 | 问题分析 | 完成 |
| 2026-03-23 14:10 | 代码修复 (v1) | 完成 |
| 2026-03-23 14:10 | 编译验证 | 通过 (8.28 KiB) |
| 2026-03-23 15:25 | 发现新问题: empty message | 分析中 |
| 2026-03-23 15:26 | 增加 maxTokens 配置 | 完成 |
| 2026-03-23 15:26 | 添加调试日志 | 完成 |
| 2026-03-23 15:26 | 编译验证 (v2) | 通过 (8.64 KiB) |

## 追加修复 (Issue #001-v2)

### 问题现象
修复 v1 后出现 "API returned an empty message" 错误。

### 根本原因
1. `max_tokens` 硬编码为 **150**，对推理模型不够
2. MiniMax 返回的内容全部是 `<think CRLF Sequences in Output ('CRLF Injection')`...` 标签，移除后变成空字符串
3. 缺少日志输出，无法调试

### 修复内容

#### 1. 新增配置项 `xcommit.maxTokens`

**文件**: `package.json`

```json
"xcommit.maxTokens": {
  "type": "number",
  "default": 500,
  "description": "Maximum tokens for the LLM response. Increase for reasoning models (MiniMax, DeepSeek)."
}
```

#### 2. 使用配置的 maxTokens

**文件**: `src/extension.ts`

```typescript
// 读取配置
const maxTokens = config.get<number>("maxTokens", 500);

// API 请求中使用
body: JSON.stringify({
  model: providerConfig.model,
  messages,
  max_tokens: maxTokens,  // 原来是硬编码 150
  temperature: 0.7,
}),
```

#### 3. 添加调试日志

```typescript
console.log("[XCommit] Config:", { provider, maxDiffLength, maxTokens, model });
console.log("[XCommit] API request sent with max_tokens:", maxTokens);
console.log("[XCommit] Raw response length:", generatedMessage.length);
console.log("[XCommit] Raw response preview:", generatedMessage.substring(0, 200));
console.log("[XCommit] After removing think tags, length:", generatedMessage.length);
```

### 查看日志方法

1. VS Code 中按 `Cmd+Shift+P`
2. 输入 `Developer: Toggle Developer Tools`
3. 切换到 `Console` 标签
4. 过滤 `[XCommit]`

### 用户操作建议

如果仍然出现空消息，请尝试：
1. 在设置中增加 `xcommit.maxTokens` 到 **1000** 或更高
2. 查看 Console 日志中的原始响应内容

## 实际修改

文件: `src/extension.ts`
位置: 第 199-201 行

```typescript
// 修改前
let generatedMessage = data.choices[0].message.content.trim();

if (

// 修改后
let generatedMessage = data.choices[0].message.content.trim();

// 移除 LLM 思考标签 (MiniMax, DeepSeek 等推理模型)
generatedMessage = generatedMessage.replace(/<think[\s\S]*?<\/think>/g, "").trim();

if (
```
