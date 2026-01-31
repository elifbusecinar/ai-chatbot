import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Upload, Trash2, Settings, Moon, Sun, MessageSquare, Sparkles, Zap } from 'lucide-react';

const AIChatbotSystem = () => {
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Hello! How can I help you today?', timestamp: new Date() }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const [apiKey, setApiKey] = useState(() => localStorage.getItem('chatbot_api_key') || '');
    const [showSettings, setShowSettings] = useState(false);
    const [customDataset, setCustomDataset] = useState('');
    const [showDatasetPanel, setShowDatasetPanel] = useState(false);
    const [sessionId] = useState(() => 'session_' + Math.random().toString(36).substr(2, 9));
    const messagesEndRef = useRef(null);

    useEffect(() => {
        localStorage.setItem('chatbot_api_key', apiKey);
    }, [apiKey]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const sendMessageToAPI = async (userMessage) => {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage,
                    session_id: sessionId,
                    api_key: apiKey || undefined,
                    use_history: true
                })
            });

            const data = await response.json();

            if (data.success) {
                return data.message;
            } else {
                throw new Error(data.error || 'An unknown error occurred');
            }
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMessage = {
            id: Date.now(),
            type: 'user',
            text: input,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await sendMessageToAPI(input);

            const botMessage = {
                id: Date.now() + 1,
                type: 'bot',
                text: response,
                timestamp: new Date()
            };

            setTimeout(() => {
                setMessages(prev => [...prev, botMessage]);
                setIsLoading(false);
            }, 800);
        } catch (error) {
            setIsLoading(false);
            const errorMessage = {
                id: Date.now() + 1,
                type: 'bot',
                text: `Sorry, an error occurred: ${error.message}. ${!apiKey ? 'Please enter your API key in the settings.' : ''}`,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const clearChat = async () => {
        try {
            await fetch(`/api/clear/${sessionId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            setMessages([
                { id: 1, type: 'bot', text: 'Chat cleared. Let\'s start a new conversation!', timestamp: new Date() }
            ]);
        } catch (error) {
            console.error('Clear chat error:', error);
        }
    };

    const handleDatasetSave = async () => {
        if (!customDataset.trim()) {
            alert('Dataset content cannot be empty!');
            return;
        }

        try {
            const response = await fetch('/api/dataset', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    dataset: customDataset,
                    session_id: sessionId
                })
            });

            const data = await response.json();

            if (data.success) {
                alert('Dataset saved successfully!');
            } else {
                alert('Dataset could not be saved: ' + data.error);
            }
        } catch (error) {
            alert('Error occurred while saving dataset: ' + error.message);
        }
    };

    // Custom color palette
    const colors = {
        dark: {
            primary: '#2d4839',      // Dark green
            secondary: '#426e55',    // Medium green
            tertiary: '#73986f',     // Light green
            accent1: '#cb748e',      // Pink
            accent2: '#d698ab',      // Light pink
            light: '#eed4db',        // Very light pink
            bg: '#1a2920',           // Very dark green
            surface: '#233830',      // Dark surface
        },
        light: {
            primary: '#73986f',      // Light green
            secondary: '#426e55',    // Medium green
            tertiary: '#2d4839',     // Dark green
            accent1: '#cb748e',      // Pink
            accent2: '#d698ab',      // Light pink
            light: '#eed4db',        // Very light pink
            bg: '#f8f3f5',           // Very light background
            surface: '#ffffff',      // White surface
        }
    };

    const theme = darkMode ? colors.dark : colors.light;

    return (
        <div
            className="min-h-screen transition-all duration-500 relative overflow-hidden"
            style={{
                background: darkMode
                    ? `linear-gradient(135deg, ${theme.bg} 0%, ${theme.primary} 100%)`
                    : `linear-gradient(135deg, ${theme.bg} 0%, ${theme.light} 100%)`
            }}
        >
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{
                        background: `radial-gradient(circle, ${theme.accent1} 0%, transparent 70%)`,
                        top: '10%',
                        left: '20%',
                        animationDuration: '4s'
                    }}
                />
                <div
                    className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 animate-pulse"
                    style={{
                        background: `radial-gradient(circle, ${theme.accent2} 0%, transparent 70%)`,
                        bottom: '10%',
                        right: '20%',
                        animationDuration: '6s',
                        animationDelay: '2s'
                    }}
                />
                <div
                    className="absolute w-64 h-64 rounded-full blur-3xl opacity-10 animate-pulse"
                    style={{
                        background: `radial-gradient(circle, ${theme.secondary} 0%, transparent 70%)`,
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        animationDuration: '5s',
                        animationDelay: '1s'
                    }}
                />
            </div>

            {/* Header */}
            <div
                className="sticky top-0 z-20 backdrop-blur-xl border-b shadow-lg transition-all duration-300"
                style={{
                    backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                    borderColor: darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'
                }}
            >
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div
                            className="relative p-3 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300"
                            style={{
                                background: `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`,
                            }}
                        >
                            <MessageSquare className="w-6 h-6 text-white" />
                            <div
                                className="absolute -top-1 -right-1 w-3 h-3 rounded-full animate-ping"
                                style={{ backgroundColor: theme.accent2 }}
                            />
                            <div
                                className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                                style={{ backgroundColor: theme.accent1 }}
                            />
                        </div>
                        <div>
                            <h1
                                className="text-xl font-bold tracking-tight"
                                style={{ color: darkMode ? theme.light : theme.tertiary }}
                            >
                                AI Chatbot System
                            </h1>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-3 h-3" style={{ color: theme.accent1 }} />
                                <p
                                    className="text-sm"
                                    style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                                >
                                    Flask + OpenAI API
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setShowDatasetPanel(!showDatasetPanel)}
                            className="p-2.5 rounded-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            style={{
                                backgroundColor: darkMode ? 'rgba(115, 152, 111, 0.2)' : 'rgba(66, 110, 85, 0.1)',
                                color: darkMode ? theme.tertiary : theme.secondary
                            }}
                            title="Dataset Management"
                        >
                            <Upload className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="p-2.5 rounded-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            style={{
                                backgroundColor: darkMode ? 'rgba(115, 152, 111, 0.2)' : 'rgba(66, 110, 85, 0.1)',
                                color: darkMode ? theme.tertiary : theme.secondary
                            }}
                            title="Settings"
                        >
                            <Settings className="w-5 h-5" />
                        </button>
                        <button
                            onClick={clearChat}
                            className="p-2.5 rounded-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            style={{
                                backgroundColor: darkMode ? 'rgba(203, 116, 142, 0.2)' : 'rgba(203, 116, 142, 0.1)',
                                color: theme.accent1
                            }}
                            title="Clear Chat"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="p-2.5 rounded-xl backdrop-blur-sm transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                            style={{
                                background: `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`,
                                color: '#ffffff'
                            }}
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Settings Panel */}
            {showSettings && (
                <div
                    className="shadow-2xl backdrop-blur-xl transition-all duration-500 animate-in slide-in-from-top"
                    style={{
                        backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                        borderBottom: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                    }}
                >
                    <div className="max-w-6xl mx-auto px-4 py-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Zap className="w-5 h-5" style={{ color: theme.accent1 }} />
                            <h3
                                className="text-lg font-semibold"
                                style={{ color: darkMode ? theme.light : theme.tertiary }}
                            >
                                API Settings
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label
                                    className="block text-sm font-medium mb-2"
                                    style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                                >
                                    OpenAI API Key
                                </label>
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder="sk-..."
                                    className="w-full px-4 py-3 rounded-xl backdrop-blur-sm outline-none transition-all duration-300 shadow-lg focus:shadow-xl"
                                    style={{
                                        backgroundColor: darkMode ? 'rgba(45, 72, 57, 0.3)' : 'rgba(255, 255, 255, 0.8)',
                                        border: `2px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                                        color: darkMode ? theme.light : theme.tertiary
                                    }}
                                />
                                <p
                                    className="text-xs mt-2"
                                    style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                                >
                                    Your API key is stored securely and only used for requests.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Dataset Panel */}
            {showDatasetPanel && (
                <div
                    className="shadow-2xl backdrop-blur-xl transition-all duration-500 animate-in slide-in-from-top"
                    style={{
                        backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.95)' : 'rgba(255, 255, 255, 0.95)',
                        borderBottom: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                    }}
                >
                    <div className="max-w-6xl mx-auto px-4 py-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Upload className="w-5 h-5" style={{ color: theme.accent2 }} />
                            <h3
                                className="text-lg font-semibold"
                                style={{ color: darkMode ? theme.light : theme.tertiary }}
                            >
                                Custom Dataset Management
                            </h3>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label
                                    className="block text-sm font-medium mb-2"
                                    style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                                >
                                    Dataset Content (JSON or Text)
                                </label>
                                <textarea
                                    value={customDataset}
                                    onChange={(e) => setCustomDataset(e.target.value)}
                                    placeholder='Example: {"topic": "artificial intelligence", "info": "..."}'
                                    rows={6}
                                    className="w-full px-4 py-3 rounded-xl backdrop-blur-sm outline-none transition-all duration-300 shadow-lg focus:shadow-xl font-mono text-sm"
                                    style={{
                                        backgroundColor: darkMode ? 'rgba(45, 72, 57, 0.3)' : 'rgba(255, 255, 255, 0.8)',
                                        border: `2px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                                        color: darkMode ? theme.light : theme.tertiary
                                    }}
                                />
                            </div>
                            <button
                                onClick={handleDatasetSave}
                                className="px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                                style={{
                                    background: `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`,
                                    color: '#ffffff'
                                }}
                            >
                                Save Dataset
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Chat Container */}
            <div className="max-w-6xl mx-auto px-4 py-6 relative z-10">
                <div
                    className="rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl transition-all duration-300"
                    style={{
                        backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.7)' : 'rgba(255, 255, 255, 0.9)',
                        border: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                    }}
                >
                    {/* Messages Area */}
                    <div className="h-[600px] overflow-y-auto p-6 space-y-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex gap-3 animate-in slide-in-from-bottom duration-500 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                            >
                                <div
                                    className="flex-shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-all duration-300"
                                    style={{
                                        background: message.type === 'bot'
                                            ? `linear-gradient(135deg, ${theme.secondary} 0%, ${theme.tertiary} 100%)`
                                            : `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`
                                    }}
                                >
                                    {message.type === 'bot' ? (
                                        <Bot className="w-5 h-5 text-white" />
                                    ) : (
                                        <User className="w-5 h-5 text-white" />
                                    )}
                                </div>
                                <div className={`flex-1 max-w-[70%] ${message.type === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                                    <div
                                        className="px-5 py-3 rounded-2xl shadow-lg backdrop-blur-sm transform hover:scale-[1.02] transition-all duration-300"
                                        style={{
                                            background: message.type === 'bot'
                                                ? darkMode
                                                    ? `linear-gradient(135deg, rgba(66, 110, 85, 0.3) 0%, rgba(115, 152, 111, 0.2) 100%)`
                                                    : `linear-gradient(135deg, rgba(238, 212, 219, 0.8) 0%, rgba(255, 255, 255, 0.9) 100%)`
                                                : `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`,
                                            color: message.type === 'bot'
                                                ? darkMode ? theme.light : theme.tertiary
                                                : '#ffffff',
                                            border: message.type === 'bot'
                                                ? `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                                                : 'none'
                                        }}
                                    >
                                        <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                                    </div>
                                    <span
                                        className="text-xs mt-1 px-2 font-medium"
                                        style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                                    >
                                        {message.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3 animate-in slide-in-from-bottom duration-500">
                                <div
                                    className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
                                    style={{
                                        background: `linear-gradient(135deg, ${theme.secondary} 0%, ${theme.tertiary} 100%)`
                                    }}
                                >
                                    <Bot className="w-5 h-5 text-white" />
                                </div>
                                <div
                                    className="px-5 py-3 rounded-2xl shadow-lg backdrop-blur-sm"
                                    style={{
                                        background: darkMode
                                            ? `linear-gradient(135deg, rgba(66, 110, 85, 0.3) 0%, rgba(115, 152, 111, 0.2) 100%)`
                                            : `linear-gradient(135deg, rgba(238, 212, 219, 0.8) 0%, rgba(255, 255, 255, 0.9) 100%)`,
                                        border: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                                    }}
                                >
                                    <div className="flex gap-1">
                                        <div
                                            className="w-2 h-2 rounded-full animate-bounce"
                                            style={{
                                                backgroundColor: theme.accent1,
                                                animationDelay: '0ms'
                                            }}
                                        />
                                        <div
                                            className="w-2 h-2 rounded-full animate-bounce"
                                            style={{
                                                backgroundColor: theme.accent2,
                                                animationDelay: '150ms'
                                            }}
                                        />
                                        <div
                                            className="w-2 h-2 rounded-full animate-bounce"
                                            style={{
                                                backgroundColor: theme.secondary,
                                                animationDelay: '300ms'
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div
                        className="p-4 backdrop-blur-xl"
                        style={{
                            backgroundColor: darkMode ? 'rgba(45, 72, 57, 0.5)' : 'rgba(238, 212, 219, 0.3)',
                            borderTop: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`
                        }}
                    >
                        <div className="flex gap-3 items-end">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type your message... (Press Enter to send)"
                                rows={1}
                                className="flex-1 px-4 py-3 rounded-2xl backdrop-blur-sm outline-none resize-none transition-all duration-300 shadow-lg focus:shadow-xl"
                                style={{
                                    minHeight: '48px',
                                    maxHeight: '120px',
                                    backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                                    border: `2px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                                    color: darkMode ? theme.light : theme.tertiary
                                }}
                            />
                            <button
                                onClick={handleSend}
                                disabled={!input.trim() || isLoading}
                                className="p-3 rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                style={{
                                    background: `linear-gradient(135deg, ${theme.accent1} 0%, ${theme.accent2} 100%)`,
                                }}
                            >
                                <Send className="w-5 h-5 text-white" />
                            </button>
                        </div>
                        <div
                            className="flex items-center justify-between mt-2 px-2 text-xs font-medium"
                            style={{ color: darkMode ? theme.tertiary : theme.secondary }}
                        >
                            <span>Shift + Enter for new line</span>
                            <span>{input.length} characters</span>
                        </div>
                    </div>
                </div>

                {/* Info Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div
                        className="p-5 rounded-2xl backdrop-blur-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                        style={{
                            backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                            border: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                            background: darkMode
                                ? `linear-gradient(135deg, rgba(66, 110, 85, 0.3) 0%, rgba(45, 72, 57, 0.5) 100%)`
                                : `linear-gradient(135deg, rgba(238, 212, 219, 0.4) 0%, rgba(255, 255, 255, 0.9) 100%)`
                        }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-5 h-5" style={{ color: theme.accent1 }} />
                            <h4 className="font-semibold" style={{ color: darkMode ? theme.light : theme.tertiary }}>
                                Quick Start
                            </h4>
                        </div>
                        <p className="text-sm" style={{ color: darkMode ? theme.tertiary : theme.secondary }}>
                            Enter your API key and start chatting
                        </p>
                    </div>

                    <div
                        className="p-5 rounded-2xl backdrop-blur-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                        style={{
                            backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                            border: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                            background: darkMode
                                ? `linear-gradient(135deg, rgba(66, 110, 85, 0.3) 0%, rgba(45, 72, 57, 0.5) 100%)`
                                : `linear-gradient(135deg, rgba(238, 212, 219, 0.4) 0%, rgba(255, 255, 255, 0.9) 100%)`
                        }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Upload className="w-5 h-5" style={{ color: theme.accent2 }} />
                            <h4 className="font-semibold" style={{ color: darkMode ? theme.light : theme.tertiary }}>
                                Custom Dataset
                            </h4>
                        </div>
                        <p className="text-sm" style={{ color: darkMode ? theme.tertiary : theme.secondary }}>
                            Upload your own data and customize
                        </p>
                    </div>

                    <div
                        className="p-5 rounded-2xl backdrop-blur-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                        style={{
                            backgroundColor: darkMode ? 'rgba(35, 56, 48, 0.6)' : 'rgba(255, 255, 255, 0.8)',
                            border: `1px solid ${darkMode ? 'rgba(115, 152, 111, 0.3)' : 'rgba(66, 110, 85, 0.2)'}`,
                            background: darkMode
                                ? `linear-gradient(135deg, rgba(66, 110, 85, 0.3) 0%, rgba(45, 72, 57, 0.5) 100%)`
                                : `linear-gradient(135deg, rgba(238, 212, 219, 0.4) 0%, rgba(255, 255, 255, 0.9) 100%)`
                        }}
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-5 h-5" style={{ color: theme.secondary }} />
                            <h4 className="font-semibold" style={{ color: darkMode ? theme.light : theme.tertiary }}>
                                Real-time
                            </h4>
                        </div>
                        <p className="text-sm" style={{ color: darkMode ? theme.tertiary : theme.secondary }}>
                            Modern chatbot with instant responses
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIChatbotSystem;
