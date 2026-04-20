# CodeGuard AI - VS Code Extension

AI-powered code security and quality scanner for Visual Studio Code.

## Features

- **Real-time Code Scanning**: Scan your code for security vulnerabilities and quality issues
- **Multiple Scan Modes**: Scan individual files or entire projects
- **AI-Powered Analysis**: Advanced AI models detect complex security patterns
- **Inline Diagnostics**: See issues directly in your editor with suggested fixes
- **Auto-Scan on Save**: Optional automatic scanning when files are saved

## Supported Languages

- JavaScript / TypeScript
- Python
- Java
- Go
- Rust
- And more...

## Usage

### Scan Current File
1. Open a file in VS Code
2. Right-click in the editor
3. Select **"CodeGuard: Scan Current File"**
4. View results in the Problems panel

### Scan Entire Project
1. Right-click in the Explorer sidebar
2. Select **"CodeGuard: Scan Entire Project"**
3. View comprehensive results

### Commands

| Command | Description |
|---------|-------------|
| `CodeGuard: Scan Current File` | Scan the active file |
| `CodeGuard: Scan Entire Project` | Scan all files in workspace |

## Configuration

Open VS Code settings (File > Preferences > Settings) and search for "CodeGuard":

| Setting | Description | Default |
|---------|-------------|---------|
| `codeguard.apiKey` | Your CodeGuard API key | "" |
| `codeguard.autoScan` | Auto-scan on file save | false |

## Getting an API Key

1. Visit [CodeGuard AI](https://codeguard-ai-prod.yhongwb.workers.dev)
2. Sign up for an account
3. Generate an API key from your dashboard
4. Paste the key in VS Code settings

## Privacy & Security

- Your code is sent to CodeGuard AI servers for analysis
- We do not store your code permanently
- All communication is encrypted via HTTPS
- See our [Privacy Policy](https://codeguard-ai-prod.yhongwb.workers.dev/privacy) for details

## Requirements

- VS Code 1.74.0 or higher
- CodeGuard API key (free tier available)
- Internet connection

## Known Issues

- Large projects may take longer to scan
- Some false positives may occur in complex codebases

## Release Notes

### 1.0.0

- Initial release
- File and project scanning
- Auto-scan on save option
- Security and quality issue detection

## Contributing

We welcome contributions! Please see our [GitHub repository](https://github.com/codeguard-ai/codeguard-vscode) for details.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- Email: support@codeguard.ai
- Issues: [GitHub Issues](https://github.com/codeguard-ai/codeguard-vscode/issues)
- Documentation: [CodeGuard Docs](https://codeguard-ai-prod.yhongwb.workers.dev/docs)

---

**Enjoy coding securely with CodeGuard AI!**
