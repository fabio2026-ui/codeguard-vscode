# CodeGuard AI - 发布者账号申请模板

## 个人/公司信息

| 项目 | 内容 |
|------|------|
| **发布者ID** | codeguard-ai |
| **显示名称** | CodeGuard AI |
| **联系邮箱** | 你的邮箱地址 |
| **个人/公司网站** | https://codeguard-ai-prod.yhongwb.workers.dev |
| **GitHub账号** | https://github.com/codeguard-ai |

---

## VS Code Publisher 创建步骤

### 第一步：访问 Publisher 管理页面
1. 打开: https://marketplace.visualstudio.com/manage
2. 使用 Microsoft 账号登录（如果没有，先注册）

### 第二步：创建 Publisher
点击 "Create Publisher" 按钮，填写以下信息：

```
ID: codeguard-ai
Name: CodeGuard AI
Display Name: CodeGuard AI
Email: 你的邮箱
URL: https://codeguard-ai-prod.yhongwb.workers.dev
```

### 第三步：生成 Personal Access Token
1. 访问: https://dev.azure.com
2. 登录（与上面的Microsoft账号相同）
3. 点击右上角用户图标 → Personal Access Tokens
4. 点击 "New Token"
5. 填写信息:
   - Name: VS Code Marketplace Publish
   - Organization: All accessible organizations
   - Expiration: 90天或1年（建议90天，可以续期）
   - Scopes: 选择 "Custom defined"
   - 勾选: **Marketplace > Publish**
6. 点击 "Create"
7. **立即复制Token**（只显示一次！）

### 第四步：本地登录 Publisher
```bash
cd /root/.openclaw/workspace/codeguard-vscode
npx vsce login codeguard-ai
# 粘贴上一步复制的Token
```

### 第五步：发布扩展
```bash
npx vsce publish
```

---

## 发布审核时间

- **自动审核**: 通常几分钟到几小时
- **人工审核**: 首次发布可能需要1-3个工作日
- **状态检查**: https://marketplace.visualstudio.com/items?itemName=codeguard-ai.codeguard-vscode

---

## 发布后的重要设置

### 1. 设置定价（可选）
访问: https://marketplace.visualstudio.com/manage/publishers/codeguard-ai/extensions/codeguard-vscode/pricing

### 2. 添加截图和GIF
在Publisher后台上传:
- 5张截图（推荐1920x1080）
- 1个功能演示GIF

### 3. 填写详细描述
```markdown
CodeGuard AI 是专为开发者设计的AI代码安全扫描工具。

**核心功能:**
- 🔍 实时代码安全扫描
- 🤖 AI驱动的漏洞检测
- 📊 项目级批量扫描
- ⚡ 自动保存时扫描
- 🛡️ 支持8+编程语言

**支持的编程语言:**
JavaScript, TypeScript, Python, Java, Go, Rust, C, C++

**使用场景:**
- 代码审查前自检
- 安全合规检查
- 代码质量提升
- 团队标准统一

**隐私说明:**
代码通过HTTPS加密传输，分析后不留存。
```

---

## 必要文件检查清单

- [x] package.json 完整配置
- [x] README.md 使用说明
- [x] LICENSE (MIT)
- [x] CHANGELOG.md
- [x] icon.png (128x128)
- [ ] screenshots/ 截图文件夹
- [x] .vscodeignore 配置
- [ ] 功能演示GIF

---

## 快速开始（复制粘贴版）

```bash
# 1. 进入项目目录
cd /root/.openclaw/workspace/codeguard-vscode

# 2. 安装vsce工具
npm install -g @vscode/vsce

# 3. 登录Publisher（首次）
vsce login codeguard-ai

# 4. 发布
vsce publish

# 5. 验证发布状态
# 访问: https://marketplace.visualstudio.com/items?itemName=codeguard-ai.codeguard-vscode
```

---

## 联系支持

- VS Code Marketplace 支持: https://marketplace.visualstudio.com/manage
- 开发者文档: https://code.visualstudio.com/api/working-with-extensions/publishing-extension

---

**最后更新时间**: 2026-04-15
**状态**: 等待创建Publisher账号
