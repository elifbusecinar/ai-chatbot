# 🤖 AI Chatbot System

A modern and advanced AI chatbot system. Flask backend + React frontend + OpenAI API.

![AI Chatbot System](https://img.shields.io/badge/AI-Chatbot-blue)
![Flask](https://img.shields.io/badge/Flask-3.0.0-green)
![React](https://img.shields.io/badge/React-18-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-API-orange)

## 🚀 Features

- ✨ **Modern and Responsive UI** - Premium interface designed with Tailwind CSS
- 🌓 **Dark/Light Mode** - Eye-friendly theme support
- 📚 **Custom Dataset Upload** - Support for custom data in JSON and text formats
- 💬 **Real-time Chat** - Instant AI responses
- 📊 **Conversation History** - Session-based chat management
- 🔐 **Secure API Integration** - Secure OpenAI API usage
- ⚡ **Fast and Performant** - Optimized build with Vite
- 🎨 **Gradient Design** - Modern and attractive visual effects
- 🔄 **Session Management** - Multi-user support

## 📦 Installation

### Requirements

- Python 3.8+
- Node.js 16+
- npm or yarn
- OpenAI API key

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   
   # Windows
   .\venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   # Copy .env.example to .env and edit:
   # OPENAI_API_KEY=sk-...
   ```

5. **Start the backend:**
   ```bash
   python app.py
   ```

   Backend will run at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

   Frontend will run at `http://localhost:3030`

## 🔑 API Key Setup

### Method 1: Environment Variable (Recommended)

In backend `.env` file:
```env
OPENAI_API_KEY=sk-your-api-key-here
```

### Method 2: Via UI

1. Open the application: `http://localhost:3030`
2. Click the ⚙️ (Settings) button in the top right corner
3. Enter your OpenAI API key
4. Start chatting!

## 📖 Usage

### Basic Chat

1. Open the app in your browser: `http://localhost:3030`
2. Set up your API key (if not in .env)
3. Type your question in the message box
4. Press Enter or click the send button
5. Wait for the AI response!

### Custom Dataset Upload

1. Click the 📤 (Upload) button in the top right corner
2. Enter your dataset content in JSON or text format:

   **JSON Example:**
   ```json
   {
     "company": "ABC Technology",
     "products": "Software development, AI solutions",
     "contact": "info@abc.com"
   }
   ```

   **Text Example:**
   ```
   Our company was founded in 2020.
   We specialize in artificial intelligence and machine learning.
   Customer satisfaction is our priority.
   ```

3. Click "Save Dataset" button
4. Now the AI will use your custom information in responses!

### Clear Chat

- Click the 🗑️ (Trash) button in the top right corner to clear conversation history

### Theme Toggle

- Click the 🌙/☀️ button in the top right corner to switch between dark/light mode

## 🛠️ Technologies

### Backend
- **Flask 3.0.0** - Python web framework
- **Flask-CORS** - Cross-origin resource sharing
- **OpenAI API v1.x** - Modern GPT model integration
- **python-dotenv** - Environment variable management
- **Gunicorn** - Production WSGI server

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library
- **PostCSS & Autoprefixer** - CSS processing

## 📁 Project Structure

```
ai-chatbot/
├── backend/
│   ├── models/
│   │   └── chatbot.py          # Chatbot logic and OpenAI integration
│   ├── routes/
│   │   └── chat_routes.py      # API endpoints
│   ├── utils/
│   │   ├── dataset_manager.py  # Dataset processing
│   │   └── openai_handler.py   # OpenAI helper functions
│   ├── data/                   # Dataset files
│   ├── app.py                  # Main Flask application
│   ├── config.py               # Configuration
│   ├── requirements.txt        # Python dependencies
│   └── .env.example           # Environment variable template
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ChatbotUI.jsx  # Main chatbot component
│   │   ├── App.jsx            # Main application
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── public/                # Static files
│   ├── index.html             # HTML template
│   ├── package.json           # Node dependencies
│   ├── vite.config.js         # Vite configuration
│   ├── tailwind.config.js     # Tailwind configuration
│   ├── postcss.config.js      # PostCSS configuration
└── README.md                  # This file
```

##  Security Notes

- ⚠️ Never commit API keys to public repositories
- 🔐 Keep the `.env` file secure in production
- 🛡️ Restrict CORS settings for production
- 🔑 Use API keys as environment variables

## 🐛 Troubleshooting

### Port Conflict
If port `3030` is in use, you can change it in `frontend/vite.config.js`.

### Backend issues
Make sure you are using the virtual environment and have installed the latest dependencies:
```bash
pip install --upgrade openai httpx
```

## 📝 License

This project is open source and available for personal use.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Contact

Feel free to open an issue for any questions.

---

**⭐ Don't forget to star if you like it!**
