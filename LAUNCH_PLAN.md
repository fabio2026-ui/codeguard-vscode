# CodeGuard AI - 发布执行计划

## 执行总览

| 阶段 | 时间 | 状态 |
|------|------|------|
| ✅ 后端API验证 | 已完成 | API在线，状态正常 |
| ✅ 扩展打包 | 已完成 | codeguard-vscode-1.0.0.vsix (929KB) |
| ✅ 图标制作 | 已完成 | 128x128 PNG |
| ✅ 文档准备 | 已完成 | README, LICENSE, 发布清单 |
| ⏳ Gumroad上架 | 30分钟 | **今天执行** |
| ⏳ VS Code市场 | 1-3天 | **明天申请** |

---

## Phase 1: 立即变现（今天，30分钟）

### 步骤1: 创建Gumroad账户 (5分钟)
1. 访问 https://gumroad.com
2. 使用邮箱注册
3. 设置收款方式（PayPal或银行账户）

### 步骤2: 创建产品页面 (15分钟)
复制 `GUMROAD_PRODUCT_PAGE.md` 的内容:
- 标题: CodeGuard AI - VS Code智能代码安全扫描器
- 价格: $19.99
- 上传文件: codeguard-vscode-1.0.0.vsix
- 启用30天退款

### 步骤3: 发布Twitter/X (10分钟)
使用下方营销文案发推，附上下载链接

---

## Phase 2: 规模化（明天）

### 步骤1: 申请VS Code Publisher账号
1. 访问 https://marketplace.visualstudio.com/manage
2. 使用Microsoft账号登录
3. 创建Publisher:
   - ID: `codeguard-ai`
   - Name: `CodeGuard AI`
4. 生成Personal Access Token（参考 PUBLISHER_SETUP.md）

### 步骤2: 重新打包并发布
```bash
cd /root/.openclaw/workspace/codeguard-vscode
npm install -g @vscode/vsce
vsce package  # 重新打包（包含新图标）
vsce login codeguard-ai
vsce publish
```

---

## Phase 3: 推广（本周）

### 社区发布清单
- [ ] Reddit r/vscode
- [ ] Reddit r/webdev
- [ ] Reddit r/programming
- [ ] Hacker News "Show HN"
- [ ] Dev.to 文章
- [ ] Twitter/X 每日一推
- [ ] LinkedIn 帖子
- [ ] 开发者微信群/Discord

### 内容策略
每天发布1-2条内容：
- 功能演示GIF
- 用户案例
- 安全小贴士
- 代码对比（Before/After）

---

## Twitter/X 营销文案

### 发布文案（主推）
```
🚀 刚发布了 CodeGuard AI - 让AI帮你检查代码安全

VS Code扩展，一键扫描：
✅ 安全漏洞
✅ 代码质量问题
✅ 8种语言支持

首发价 $19.99（一次性买断）

🔗 链接在 bio

#vscode #coding #ai #developer
```

### 功能展示文案
```
CodeGuard AI 的扫描结果：

发现3个高危安全问题，5个代码异味
直接标注在编辑器里，附带修复建议

比Code Review更快，比人眼更准 ⚡

#codequality #security #vscodeextension
```

### 痛点文案
```
提交代码后才被告知有安全漏洞？😤

CodeGuard AI 让你在写代码时就发现问题：
- 保存时自动扫描
- 一键修复建议
- 支持8种语言

不再被Review打回！

#devtools #programming
```

### 社会证明文案（获得用户后）
```
"用了CodeGuard AI后，我们的安全漏洞减少了80%"
- 某 startup CTO

开发者们都在用 CodeGuard AI 保护代码安全 🛡️

现在有30天免费试用！

#testimonial #developerfeedback
```

---

## 关键里程碑

| 日期 | 目标 | 成功标准 |
|------|------|---------|
| Day 1 | Gumroad上架 | 产品页面上线 |
| Day 1 | 首次销售 | 1个付费用户 |
| Day 3 | VS Code市场审核 | 收到通过通知 |
| Day 7 | 首批反馈 | 5个用户评价 |
| Day 14 | 收入目标 | $100 |
| Day 30 | 规模化 | 20个付费用户 |

---

## 收入预测

| 渠道 | 月1 | 月3 | 月6 |
|------|-----|-----|-----|
| Gumroad | $200 | $500 | $1000 |
| VS Code市场 | $0 | $300 | $800 |
| 企业定制 | $0 | $0 | $2000 |
| **总计** | **$200** | **$800** | **$3800** |

---

## 风险控制

| 风险 | 概率 | 应对策略 |
|------|------|---------|
| VS Code审核被拒 | 中 | 先Gumroad验证需求 |
| 用户获取困难 | 中 | 社区推广+内容营销 |
| API成本过高 | 低 | 限制免费额度，引导付费 |
| 竞品出现 | 高 | 快速迭代，差异化功能 |

---

## 下一步行动（现在就做）

1. **打开 https://gumroad.com**
2. **创建产品，复制GUMROAD_PRODUCT_PAGE.md内容**
3. **上传 codeguard-vscode-1.0.0.vsix**
4. **发布Twitter**
5. **等待第一单！**

---

**今天就能开始收钱。准备好了吗？**
