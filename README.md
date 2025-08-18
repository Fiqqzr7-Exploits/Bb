# 🛡️ LuaGuard

A modern, professional Lua script protection platform with pastebin-style raw links for secure script distribution and management.

![LuaGuard Banner](https://via.placeholder.com/800x200/1a1a1a/f97316?text=LuaGuard+-+Professional+Lua+Script+Protection)

## ✨ Features

### 🔐 Script Protection
- **Free for All** - Open access for everyone
- **User Management** - Whitelist/blacklist system with Roblox User ID integration
- **Real-time Protection** - Server-side validation for every script execution
- **Anti-Tamper** - Protected against common bypass methods

### 🎨 Pastebin-Style Raw Links
- **Beautiful Code Viewer** - Professional interface with syntax highlighting
- **Line Numbers** - Easy code navigation and reference
- **One-Click Actions** - Copy script, download files, copy loadstrings
- **Responsive Design** - Works perfectly on all devices
- **Terminal Theme** - Clean, developer-friendly interface

### 📊 Management Dashboard
- **Project Overview** - Comprehensive statistics and metrics
- **User Management** - Easy whitelist/blacklist administration
- **Execution Tracking** - Monitor script usage and performance
- **Real-time Updates** - Live synchronization across all platforms

### 🚀 Developer Experience
- **Next.js 14** - Modern React framework with App Router
- **TypeScript** - Full type safety throughout the codebase
- **Tailwind CSS** - Utility-first CSS framework for rapid development
- **Shadcn/ui** - Beautiful, accessible component library

## 🌐 Live Demo

Visit the live application: [https://luaguardsme.vercel.app](https://luaguardsme.vercel.app)

## 🔧 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/luaguard.git
   cd luaguard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📖 How It Works

### Creating a Project

1. **Upload Your Script** - Upload any `.txt` file containing your Lua code
2. **Choose Protection Type**:
   - **Free for All**: Anyone can execute the script
   - **User Management**: Control access with whitelist/blacklist
3. **Get Your Links** - Receive both raw execution links and pastebin-style viewing links

### Raw Links

When someone visits a raw link like `https://luaguardsme.vercel.app/raw/abc123`, they see:

- **Browser Users**: Beautiful pastebin interface with code viewer and tools
- **Roblox HttpGet**: Raw script content with built-in protection

### Script Execution

```lua
-- Use the generated loadstring in Roblox
loadstring(game:HttpGet("https://luaguardsme.vercel.app/raw/your-script-id"))()
```

## 🛠️ API Reference

### GET /raw/[id]

Serves both pastebin interface and raw script content based on request type.

**Parameters:**
- `id` - Script identifier
- `userId` (optional) - Roblox User ID for user management scripts

**Response Types:**
- **Browser Request**: HTML pastebin interface
- **HttpGet Request**: Raw Lua script or protection message

### POST /api/projects

Synchronize projects to server storage.

**Body:**
```json
{
  "script-id": {
    "id": "script-id",
    "name": "My Script",
    "type": "user-management",
    "script": "print('Hello World')",
    "whitelisted": ["123456789"],
    "blacklisted": [],
    "executions": 42,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## 🎯 Project Structure

```
├── app/
│   ├── api/           # API routes
│   ├── raw/[id]/      # Pastebin-style script viewer
│   ├── projects/      # Project management
│   ├── dashboard/     # Analytics dashboard
│   └── ...
├── components/
│   └── ui/            # Shadcn/ui components
├── lib/               # Utility functions
├── hooks/             # Custom React hooks
└── public/            # Static assets
```

## 🚀 Deployment

### Vercel (Recommended)

1. Fork this repository
2. Import to Vercel
3. Deploy with default settings

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🛡️ Security

For security concerns, please email security@luaguard.dev instead of using the issue tracker.

## 📞 Support

- **Documentation**: [docs.luaguard.dev](https://docs.luaguard.dev)
- **Discord**: [Join our community](https://discord.gg/luaguard)
- **Email**: support@luaguard.dev

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework for production
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Shadcn/ui](https://ui.shadcn.com/) - Beautifully designed components
- [Lucide](https://lucide.dev/) - Beautiful & consistent icons

---

<div align="center">
  <strong>Built with ❤️ by the LuaGuard Team</strong>
  <br>
  <sub>Protecting Lua scripts, one line of code at a time.</sub>
</div>