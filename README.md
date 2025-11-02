# 🤖 Gemini AI MCP Server with Web Frontend

A powerful Model Context Protocol (MCP) server powered by **Google Gemini AI** with a beautiful, modern web interface. This project provides both an MCP-compatible server for integration with MCP clients and a standalone web application for direct interaction with Gemini AI.

![Node.js](https://img.shields.io/badge/Node.js-18+-green)
![Gemini](https://img.shields.io/badge/Gemini-AI-orange)
![Express](https://img.shields.io/badge/Express-4.21-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🤖 **Gemini AI Integration** - Powered by Google's latest Gemini 2.5 models
- 🌐 **Beautiful Web Frontend** - Modern, responsive chat interface
- 🔌 **MCP Server Support** - Compatible with Model Context Protocol clients
- ⚙️ **Customizable Settings** - Adjust model and system instructions
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🚀 **Fast & Efficient** - Built with Express.js for optimal performance

## 🎯 What is MCP?

Model Context Protocol (MCP) is a standardized protocol for AI assistants to securely access up-to-date information and take actions across tools and data sources. This project implements an MCP server that exposes Gemini AI capabilities.

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** installed on your system
- A **Google Gemini API key** (Get yours from [Google AI Studio](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sharan-G-S/MCP-Project-1.git
   cd MCP-Project-1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file in the project root:
   ```bash
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```

   > 💡 **Note:** Replace `your_gemini_api_key_here` with your actual Gemini API key.

## 🎮 Usage

### Option 1: Web Interface (Recommended for most users)

Start the web server to access the beautiful chat interface:

```bash
npm run web
```

Then open your browser and navigate to:
```
http://localhost:3000
```

**Features:**
- 💬 Real-time chat with Gemini AI
- ⚙️ Customizable system instructions
- 🔄 Model selection (Gemini 2.5 Flash, Gemini 2.5 Pro, Gemini 2.0 Flash, and more)

### Option 2: MCP Server Mode

For integration with MCP-compatible clients:

```bash
npm start
```

This starts the MCP server in stdio mode. Configure your MCP client to use:
- **Command:** `node src/mcp-server.js`
- **Working Directory:** Project root

### Option 3: Demo Script

Test your API key and configuration:

```bash
npm run demo
```

This runs a quick demo that sends a sample prompt to Gemini AI.

## 🛠️ Available Scripts

| Command | Description |
|---------|-------------|
| `npm run web` | Start the web server (port 3000) |
| `npm start` | Start the MCP server (stdio mode) |
| `npm run demo` | Run a quick demo test |

## 📋 Project Structure

```
MCP-Project-1/
├── src/
│   ├── mcp-server.js      # MCP server implementation
│   ├── web-server.js      # Express web server
│   └── demo.js            # Demo script
├── public/
│   ├── index.html         # Frontend HTML
│   ├── styles.css         # Styling
│   └── app.js             # Frontend JavaScript
├── package.json
├── .env                   # Environment variables (create this)
└── README.md
```

## 🔧 API Endpoint

The web server exposes a REST API endpoint:

### POST `/api/chat`

Send a chat request to Gemini AI.

**Request Body:**
```json
{
  "prompt": "Your question here",
  "system": "Optional system instruction",
  "model": "gemini-2.5-flash"
}
```

**Response:**
```json
{
  "response": "AI generated response"
}
```

## 🎨 MCP Tool: `ask_ai`

The MCP server exposes an `ask_ai` tool with the following schema:

- **Name:** `ask_ai`
- **Description:** Get a helpful answer from Gemini AI
- **Parameters:**
  - `prompt` (string, required) - User prompt/question
  - `system` (string, optional) - System instruction
  - `model` (string, optional) - Gemini model name (default: `gemini-2.5-flash`)
  
  **Available Models:**
  - `gemini-2.5-flash` - Fast and efficient (default)
  - `gemini-2.5-pro` - Most capable model
  - `gemini-2.0-flash` - Stable version
  - `gemini-flash-latest` - Latest Flash release
  - `gemini-pro-latest` - Latest Pro release

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Required |
| `GEMINI_MODEL` | Gemini model to use | `gemini-2.5-flash` |
| `PORT` | Web server port | `3000` |

## 🎯 Use Cases

- 🤖 **AI Chatbot** - Deploy your own Gemini-powered chat interface
- 🔌 **MCP Integration** - Connect to MCP-compatible AI assistants
- 🧪 **AI Experimentation** - Test and experiment with Gemini models
- 📚 **Learning Tool** - Understand MCP protocol and Gemini API integration

## 🔄 Recent Updates

- ✅ Updated to latest Gemini 2.5 models (deprecated `gemini-pro` removed)
- ✅ Improved error handling with helpful quota and API error messages
- ✅ Simplified UI by removing temperature control (fixed at 0.2)
- ✅ Added support for multiple Gemini model variants

## 🛡️ Security Notes

- ⚠️ **Never commit your `.env` file** - It contains sensitive API keys
- 🔒 Keep your Gemini API key secure and private
- 🌐 Consider using environment variables in production
- 🔐 Add authentication if deploying publicly

## 📦 Dependencies

- `@google/generative-ai` - Google Gemini AI SDK
- `@modelcontextprotocol/sdk` - MCP protocol implementation
- `express` - Web server framework
- `dotenv` - Environment variable management

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest new features
- 🔧 Submit pull requests
- 📖 Improve documentation

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Google Gemini AI for the powerful AI model
- Model Context Protocol team for the MCP specification
- All contributors and users of this project

## 📧 Contact

For questions, suggestions, or support, please open an issue on GitHub.

---

**Made with 💚 by [Sharan G S](https://github.com/Sharan-G-S)**

🚀 *"Cultivating Intelligence to Build the Future of Autonomous Systems."*
