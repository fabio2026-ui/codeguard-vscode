# CodeGuard VS Code - 市场发布指南
**创建时间**: 2026-04-15 19:40 GMT+8
**扩展文件**: codeguard-vscode-1.0.0.vsix (551KB)
**状态**: 准备发布到VS Code Marketplace

---

## 📦 发布前检查清单

### ✅ 已完成
- [x] 扩展代码完成
- [x] package.json 配置正确
- [x] README.md 完整
- [x] .vsix 已打包 (1.0.0)
- [x] 图标文件 (128x128)

### ⏳ 待完成
- [ ] VS Code Marketplace 开发者账号 ($5一次性)
- [ ] 发布令牌 (Personal Access Token)
- [ ] 实际发布命令执行

---

## 🚀 发布步骤

### 步骤1: 创建开发者账号 (需要$5)

```bash
# 1. 访问
https://marketplace.visualstudio.com/manage

# 2. 点击 "Become a Publisher"
# 3. 填写发布者信息
# 4. 支付 $5 (一次性)
# 5. 等待审核通过 (通常几分钟)
```

### 步骤2: 创建发布令牌

```bash
# 1. 访问 Azure DevOps
https://dev.azure.com

# 2. 创建个人访问令牌 (PAT)
#    - Organization: All accessible organizations
#    - Scopes: Marketplace (Publish)

# 3. 复制令牌 (格式: xxxxxx-xxx-xxx-xxx-xxxxxxxx)
```

### 步骤3: 安装发布工具

```bash
npm install -g @vscode/vsce
```

### 步骤4: 发布扩展

```bash
# 登录
vsce login <publisher-name>

# 发布
vsce publish

# 或使用 .vsix 文件
vsce publish --packagePath codeguard-vscode-1.0.0.vsix
```

---

## 📝 市场页面优化

### 标题
```
CodeGuard AI - Security & Quality Scanner
```

### 简短描述 (限制: 200字符)
```
AI-powered security vulnerability and code quality scanner. Real-time analysis with inline diagnostics and auto-fix suggestions.
```

### 完整描述 (Markdown)
```markdown
## 🔒 CodeGuard AI - Your AI Security Copilot

**Real-time security scanning directly in VS Code.**

### ✨ Features

- **Instant Security Scanning**: Detect vulnerabilities as you code
- **AI-Powered Analysis**: Advanced models find complex security patterns
- **Inline Diagnostics**: See issues with suggested fixes
- **Auto-Scan on Save**: Optional automatic scanning
- **Multi-Language Support**: JS/TS, Python, Java, Go, Rust, and more

### 🛡️ Security Coverage

- Injection vulnerabilities (SQL, NoSQL, Command)
- Authentication/Authorization flaws
- Sensitive data exposure
- XXS and CSRF risks
- Insecure dependencies
- Cryptographic issues

### 🚀 Quick Start

1. Install extension
2. Open a file
3. Right-click → "CodeGuard: Scan Current File"
4. View results in Problems panel

### 💳 Pricing

- **Free tier**: 50 scans/month
- **Pro**: $9/month (unlimited scans, priority support)

[Get API Key](https://codeguard-ai-prod.yhongwb.workers.dev)

---

**Privacy**: Your code is encrypted during transmission and not stored permanently.
```

### 截图/GIF

需要准备:
- [ ] 扩展图标 (128x128 PNG)
- [ ] 功能截图 (1280x800)
- [ ] 演示GIF (推荐)

---

## 📈 发布后推广

### 渠道清单

| 渠道 | 优先级 | 内容 |
|------|--------|------|
| Reddit r/vscode | 🔴 高 | 功能介绍+下载链接 |
| Reddit r/webdev | 🔴 高 | 安全扫描场景 |
| Twitter | 🔴 高 | GIF演示+CTA |
| LinkedIn | 🟡 中 | 开发者生产力 |
| Dev.to | 🟡 中 | 技术实现文章 |
| Product Hunt | 🟡 中 | 发布日准备 |
| VS Code Newsletter | 🟢 低 | 官方推荐 |

### Reddit 发布模板

**r/vscode**
```
I built a free AI security scanner for VS Code

Hi r/vscode!

Built an extension that scans your code for security vulnerabilities using AI.

Features:
• Real-time scanning (inline diagnostics)
• 50+ vulnerability patterns
• Auto-scan on save
• Multi-language support

Free tier: 50 scans/month
Install: [marketplace link]

Looking for feedback from security-conscious devs!
```

---

## 💰 变现策略

### 免费版 (获客)
- 50 scans/month
- 基础漏洞检测
- 社区支持

### Pro版 ($9/month)
- Unlimited scans
- Advanced AI models
- Priority support
- Team features

### 预期收入
- 1000 users × 10% conversion × $9 = $900/month
- 5000 users × 10% conversion × $9 = $4,500/month

---

## ⏰ 发布时间表

| 时间 | 任务 | 状态 |
|------|------|------|
| 今天 | 创建Marketplace账号 | ⏳ 待执行 |
| +1天 | 发布扩展 | ⏳ 待执行 |
| +2天 | Reddit/Twitter推广 | ⏳ 待执行 |
| +1周 | Product Hunt发布 | ⏳ 待执行 |

---

## 🎯 下一步

**需要你执行:**
1. 访问 https://marketplace.visualstudio.com/manage
2. 创建开发者账号 ($5)
3. 给我publisher name，我帮你完成后续发布

或者:
- 给我Azure DevOps Token，我自动发布
- 你现在执行步骤1-2，我远程协助步骤3-4

---

*发布准备完成: 2026-04-15 19:40*
*状态: 等待VS Code Marketplace账号*
