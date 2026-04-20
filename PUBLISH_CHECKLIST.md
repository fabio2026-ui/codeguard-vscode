# CodeGuard VS Code Extension - 发布清单

## 产品信息

| 属性 | 值 |
|------|-----|
| **名称** | CodeGuard AI - Code Review |
| **版本** | 1.0.0 |
| **包文件** | codeguard-vscode-1.0.0.vsix (909 KB) |
| **位置** | `/root/.openclaw/workspace/codeguard-vscode/` |
| **分类** | Linters, Machine Learning, Security |

## 功能特性

- ✅ 单文件扫描 (右键菜单)
- ✅ 整个项目扫描 (Explorer右键)
- ✅ 实时诊断显示 (Problems面板)
- ✅ 自动扫描保存 (可配置)
- ✅ 多语言支持 (JS/TS/Python/Java/Go/Rust/C/C++)
- ✅ API Key配置

## 发布前检查清单

### 代码质量
- [x] TypeScript编译通过
- [x] 基本功能实现
- [x] README文档完整
- [x] LICENSE文件 (MIT)
- [ ] 图标添加 (建议128x128 PNG)
- [ ] 截图/GIF演示 (建议)

### VS Code市场要求
- [ ] 创建Publisher账号: https://marketplace.visualstudio.com/manage
- [ ] 生成Personal Access Token
- [ ] 登录: `vsce login <publisher>`
- [ ] 发布: `vsce publish`

## 发布步骤

### 1. 创建图标 (可选但推荐)
```bash
# 准备128x128像素的图标
# 保存为: codeguard-vscode/icon.png
# 并在package.json中添加: "icon": "icon.png"
```

### 2. 创建Publisher账号
1. 访问 https://marketplace.visualstudio.com/manage
2. 使用Microsoft账号登录
3. 创建Publisher:
   - ID: `codeguard-ai`
   - 名称: `CodeGuard AI`
   - 邮箱: 你的邮箱

### 3. 生成Access Token
1. 访问 https://dev.azure.com
2. 创建Personal Access Token
3. 权限: Marketplace (Publish)
4. 复制Token

### 4. 登录并发布
```bash
cd /root/.openclaw/workspace/codeguard-vscode
vsce login codeguard-ai
# 输入Token
vsce publish
```

### 5. 验证发布
- 访问: https://marketplace.visualstudio.com/items?itemName=codeguard-ai.codeguard-vscode
- 检查页面是否正常显示
- 测试安装功能

## API后端配置

当前API端点: `https://codeguard-ai-prod.yhongwb.workers.dev`

**需要确保**:
1. API服务在线
2. `/api/scan` 端点可用
3. API Key验证正常工作

## 版本历史

### 1.0.0 (2026-04-13)
- 初始发布
- 文件和项目扫描功能
- 支持8种编程语言
- 自动扫描保存选项
- VS Code诊断集成

## 后续优化计划

- [ ] 添加更多语言支持
- [ ] 自动修复建议
- [ ] 扫描历史记录
- [ ] 团队/企业功能
- [ ] 离线模式支持

## 相关链接

- GitHub: https://github.com/codeguard-ai/codeguard-vscode
- 官网: https://codeguard-ai-prod.yhongwb.workers.dev
- 问题反馈: https://github.com/codeguard-ai/codeguard-vscode/issues

---

**状态**: ✅ 打包完成，待发布到VS Code市场
**发布者**: 需要创建Publisher账号
**预计时间**: 10-15分钟
