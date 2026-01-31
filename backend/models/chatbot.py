from openai import OpenAI
from config import Config

class Chatbot:
    def __init__(self, api_key=None):
        self.api_key = api_key or Config.OPENAI_API_KEY
        self.client = OpenAI(api_key=self.api_key)
        self.model = Config.OPENAI_MODEL
        self.max_tokens = Config.MAX_TOKENS
        self.temperature = Config.TEMPERATURE
        self.conversation_history = []
        self.custom_context = ""
    
    def set_custom_context(self, context):
        """Set custom dataset context"""
        self.custom_context = context
    
    def add_message(self, role, content):
        """Add message to conversation history"""
        self.conversation_history.append({
            "role": role,
            "content": content
        })
    
    def get_response(self, user_message, use_history=True):
        """Get response from OpenAI API or Mock in Demo Mode"""
        # Demo Mode check
        if Config.DEMO_MODE:
            import time
            mock_response = f"Demo Modu Aktif! Mesajınızı aldım: '{user_message}'"
            if self.custom_context:
                mock_response += f"\n\nNot: Özel veri setinizdeki bilgileri biliyorum: {self.custom_context[:50]}..."
            
            # Simulate a small delay for realism
            time.sleep(0.5)
            
            # Add to history
            self.add_message("user", user_message)
            self.add_message("assistant", mock_response)
            
            return {
                'success': True,
                'message': mock_response,
                'tokens_used': 0
            }

        try:
            # Re-initialize client if api_key changed
            if self.api_key != self.client.api_key:
                self.client = OpenAI(api_key=self.api_key)

            messages = []
            
            # System message (add custom context if available)
            system_message = "Sen yardımcı bir AI asistanısın."
            if self.custom_context:
                system_message += f"\n\nÖzel bilgi: {self.custom_context}"
            
            messages.append({"role": "system", "content": system_message})
            
            # Add conversation history
            if use_history:
                messages.extend(self.conversation_history[-10:])  # Last 10 messages
            
            # Current user message
            messages.append({"role": "user", "content": user_message})
            
            # OpenAI API call
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=self.max_tokens,
                temperature=self.temperature
            )
            
            bot_message = response.choices[0].message.content
            
            # Add to history
            self.add_message("user", user_message)
            self.add_message("assistant", bot_message)
            
            return {
                'success': True,
                'message': bot_message,
                'tokens_used': response.usage.total_tokens
            }
            
        except Exception as e:
            return {
                'success': False,
                'error': str(e),
                'message': f'An error occurred: {str(e)}'
            }
    
    def clear_history(self):
        """Clear conversation history"""
        self.conversation_history = []
    
    def get_history(self):
        """Get conversation history"""
        return self.conversation_history
