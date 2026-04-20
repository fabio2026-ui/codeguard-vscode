# CodeGuard AI - 常见问题回复模板

**使用说明**: 复制粘贴这些回复，快速回应用户问题

---

## 💰 价格相关

### Q: 价格是多少？
```
CodeGuard AI is $19.99 one-time purchase. No subscriptions, no recurring fees. 

Launch week special: 50% off with code LAUNCH50 (first 50 customers)

https://gumroad.com/l/codeguard-ai
```

### Q: 有免费试用吗？
```
Yes! You can try it for free at https://codeguard-ai-prod.yhongwb.workers.dev

Or buy with confidence - we offer a 30-day money-back guarantee. Not satisfied? Full refund, no questions asked.
```

### Q: 为什么是单次付费而不是订阅？
```
I believe developer tools should be affordable. Most security tools charge $50+/month which is expensive for indie developers and small teams.

$19.99 one-time makes it accessible while covering development costs.
```

### Q: 以后会有订阅模式吗？
```
No plans for subscription for individual users. The one-time purchase includes lifetime updates.

We may introduce team/enterprise features in the future with different pricing, but individual licenses remain one-time purchase.
```

---

## 🔒 安全与隐私

### Q: 我的代码会被上传到哪里？
```
Your code is:
• Transmitted over HTTPS (encrypted)
• Processed in memory only
• Never stored permanently
• Not used for training our AI

The backend runs on Cloudflare Workers (edge computing), so your code stays close to your region and is processed instantly then discarded.
```

### Q: 代码会被保存或用于训练吗？
```
No. Your code is never stored permanently and is never used to train our AI models. It's processed in memory only and discarded immediately after analysis.

For enterprises requiring additional security, we offer self-hosted options. DM me if interested.
```

### Q: 支持私有化部署吗？
```
Yes! For teams and enterprises who need it, we offer self-hosted options where the entire backend runs on your infrastructure.

DM me if you're interested in the enterprise/self-hosted version.
```

---

## 💻 技术相关

### Q: 支持哪些编程语言？
```
Currently supported:
✅ JavaScript
✅ TypeScript  
✅ Python
✅ Java
✅ Go
✅ Rust
✅ C
✅ C++
✅ PHP
✅ Ruby

More languages coming based on user requests!
```

### Q: 和 ESLint/Prettier/SonarQube 有什么区别？
```
Great question! They're complementary tools:

ESLint/Prettier: Code style and basic quality
SonarQube: Enterprise static analysis ($150+/month)
CodeGuard AI: Security-focused, AI-powered

CodeGuard specifically detects:
• SQL injection
• XSS vulnerabilities  
• Authentication flaws
• Cryptography issues
• Insecure API usage

The AI component reduces false positives that traditional tools are prone to. And at $19.99 one-time vs $150+/month for SonarQube.
```

### Q: 和 GitHub Copilot/ChatGPT 有什么区别？
```
Copilot and ChatGPT are general-purpose AI assistants. They might mention security if you ask, but:
• They don't proactively scan your code
• They don't categorize by severity
• They don't integrate with VS Code's problem panel
• They don't focus specifically on security

CodeGuard AI is purpose-built for security:
• Automatically detects vulnerability patterns
• Uses AST parsing + AI semantic analysis
• Integrated into your workflow (no context switching)
• Specifically trained on security vulnerabilities

Think of Copilot as your pair programmer, CodeGuard as your security specialist.
```

### Q: 准确率如何？误报多吗？
```
Traditional static analyzers have 30-40% false positive rates. CodeGuard AI uses AI semantic analysis to understand context, reducing false positives to around 10%.

Of course, no tool is perfect. If you find false positives, please report them - we continuously improve the detection engine.
```

### Q: API 有调用限制吗？
```
The extension includes a generous API quota that covers normal usage for individual developers. Most users won't hit the limit.

If you do need more scans, additional credits are available at cost (we don't markup API costs). Enterprise users can get unlimited scanning with self-hosted options.
```

---

## 🛠️ 安装与使用

### Q: 如何安装？
```
1. Download the .vsix file from Gumroad after purchase
2. Open VS Code
3. Go to Extensions → Click "..." → "Install from VSIX"
4. Select the downloaded file
5. Reload VS Code

You'll receive your API key after purchase to activate the extension.
```

### Q: 购买后会收到什么？
```
After purchase you'll receive:
📦 CodeGuard VS Code Extension (.vsix file)
🔑 Your personal API key
📖 Installation & Setup Guide (PDF)
💬 Priority email support

Plus lifetime free updates!
```

### Q: 可以在多个设备上使用吗？
```
Yes, your license is per-person, not per-device. You can use it on all your personal machines with the same API key.

For team licenses (multiple users), contact us for team pricing.
```

### Q: 支持哪些 VS Code 版本？
```
CodeGuard AI requires VS Code 1.70.0 or later. It works on:
• Windows
• macOS  
• Linux

Both VS Code and VS Code Insiders are supported.
```

---

## 🚀 产品与功能

### Q: 会开源吗？
```
Not currently open source (still figuring out the business model), but I'm considering opening the VS Code extension part while keeping the AI backend proprietary.

If that's something the community wants, let me know and I'll prioritize it.
```

### Q: 有团队/企业版吗？
```
Currently focused on individual developers, but team features are on the roadmap:
• Team dashboards
• Shared scanning configurations
• Integration with CI/CD pipelines
• Centralized reporting

If you need team features now, DM me - we can discuss custom enterprise solutions including self-hosting.
```

### Q: 后续会添加什么功能？
```
On the roadmap:
• GitHub Actions integration
• More language support (Rust, Swift, etc.)
• Custom rule creation
• Team collaboration features
• IDE plugins (JetBrains, Sublime, etc.)

Your feedback shapes the roadmap! Let me know what you need.
```

### Q: 有认证/合规证书吗？
```
Not formally certified (that's a long and expensive process), but the detection rules are based on:
• OWASP Top 10
• CWE (Common Weakness Enumeration)
• SANS Top 25
• Real-world CVE patterns

The AI component adds semantic understanding on top of these patterns.

If you're in a regulated industry that requires certified tools, CodeGuard AI is probably a layer on top of your existing compliance stack, not a replacement.
```

---

## 📞 支持与反馈

### Q: 如何联系支持？
```
You can reach me at:
• Email: support@codeguard.ai
• Twitter: @codeguardai
• Or DM me here!

I typically respond within 24 hours, often faster.
```

### Q: 发现 bug 怎么办？
```
Please report it! You can:
• Email support@codeguard.ai
• DM me on Twitter @codeguardai
• Comment here

Include:
• What you were doing
• What happened
• What you expected to happen
• Screenshots if applicable

I fix bugs quickly - usually within 24-48 hours.
```

### Q: 如何申请退款？
```
Not satisfied? No problem. Just email support@codeguard.ai with your Gumroad order number and I'll process a full refund within 30 days, no questions asked.

Your feedback on why it didn't work for you would be appreciated (but is not required).
```

---

## 🎯 推广相关

### Q: 有联盟计划吗？
```
Yes! We offer 20% commission through Gumroad's affiliate program.

Sign up here: [Gumroad affiliate link]

Perfect for:
• Developer advocates
• Tech YouTubers/bloggers
• Open source maintainers
• Anyone who recommends dev tools
```

### Q: 可以申请免费副本评测吗？
```
Absolutely! If you're a:
• Tech blogger/YouTuber with an audience
• Open source maintainer
• Developer advocate
• Influential community member

DM me with your platform/links and I'll send you a review copy.
```

---

## 💬 通用互动模板

### 感谢购买
```
Thanks for grabbing a copy! 🙏

DM me if you have any questions or feedback. I'm here to help!
```

### 邀请评价
```
Glad you're finding it useful! 🎉

If you have a moment, would you mind leaving a review on Gumroad? It really helps other developers discover the tool.

Either way, thanks for your support!
```

### 处理负面反馈
```
Thanks for the honest feedback. I understand [their concern].

Here's what I'm doing about it: [explain action]

If this doesn't work for your use case, I'm happy to process a full refund. Just email support@codeguard.ai with your order number.
```

### 处理质疑
```
Totally fair question. Here's my reasoning: [explain]

Happy to refund if it doesn't work for your use case though!
```

---

**提示**: 保存这些回复到剪贴板工具（如 Pastebot, Clipy），可以快速粘贴回复常见问题
