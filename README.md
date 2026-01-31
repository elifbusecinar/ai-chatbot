<<<<<<< HEAD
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
- 🧪 **Demo Mode** - Test the UI without an API key (Configurable via .env)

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
   venv\Scripts\activate
   
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   # Copy .env.example to .env
   cp .env.example .env
   
   # Edit .env file and add your API key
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
DEMO_MODE=False
```

### Method 2: Via UI

1. Open the application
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
- **OpenAI API 1.3.0** - GPT model integration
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
│   └── postcss.config.js      # PostCSS configuration
└── README.md                  # This file
```

## 🔌 API Endpoints

### POST `/api/chat`
Send message and get AI response

**Request Body:**
```json
{
  "message": "Hello, how are you?",
  "session_id": "session_abc123",
  "api_key": "sk-...",
  "use_history": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "I'm doing well, thank you! How can I help you?",
  "timestamp": 1234567890,
  "session_id": "session_abc123",
  "tokens_used": 45
}
```

### GET `/api/history/<session_id>`
Get conversation history

**Response:**
```json
{
  "success": true,
  "history": [
    {"role": "user", "content": "Hello"},
    {"role": "assistant", "content": "Hello! How can I help you?"}
  ],
  "session_id": "session_abc123"
}
```

### POST `/api/clear/<session_id>`
Clear conversation history

**Response:**
```json
{
  "success": true,
  "message": "Conversation history cleared",
  "session_id": "session_abc123"
}
```

### POST `/api/dataset`
Upload custom dataset

**Request Body:**
```json
{
  "dataset": "{\"topic\": \"artificial intelligence\", \"info\": \"...\"}",
  "session_id": "session_abc123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Dataset uploaded successfully",
  "session_id": "session_abc123"
}
```

### GET `/health`
Backend health check

**Response:**
```json
{
  "status": "healthy",
  "message": "AI Chatbot System is running"
}
```

## 🚀 Production Deployment

### Backend (with Gunicorn)

```bash
cd backend
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (Build)

```bash
cd frontend
npm run build
# The dist/ folder will be created, host this folder on your web server
```

## 🧪 Demo Mode

If you don't have an OpenAI API key or quota, you can enable Demo Mode in the backend `.env` file:
```env
DEMO_MODE=True
```
This will return mock responses and let you test the interface and Dataset Management features.

## 🔒 Security Notes

- ⚠️ Never commit API keys to public repositories
- 🔐 Keep the `.env` file secure in production
- 🛡️ Restrict CORS settings for production
- 🔑 Use API keys as environment variables

## 🐛 Troubleshooting

### Backend won't start
```bash
# Port might be in use, try a different port
python app.py --port 5001
```

### Frontend can't connect to API
- Make sure backend is running (`http://localhost:5000/health`)
- Check CORS settings
- Verify proxy settings in `vite.config.js`

### OpenAI API error
- Ensure your API key is valid
- Check that you have credits in your OpenAI account
- You might have hit rate limits, wait and try again

## 📝 License

This project is licensed under the MIT License.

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
=======
# ai-chatbot
>>>>>>> f34097152bc6ff1acc331f1b79d42e47640ea66a
