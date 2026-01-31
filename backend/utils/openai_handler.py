from openai import OpenAI
from config import Config

class OpenAIHandler:
    def __init__(self, api_key=None):
        self.api_key = api_key or Config.OPENAI_API_KEY
        self.client = OpenAI(api_key=self.api_key)
    
    def test_connection(self):
        """OpenAI API bağlantısını test et"""
        try:
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": "test"}],
                max_tokens=5
            )
            return {'success': True, 'message': 'Bağlantı başarılı'}
        except Exception as e:
            return {'success': False, 'error': str(e)}
    
    def get_available_models(self):
        """Kullanılabilir modelleri listele"""
        try:
            models = self.client.models.list()
            chat_models = [m.id for m in models.data if 'gpt' in m.id]
            return {'success': True, 'models': chat_models}
        except Exception as e:
            return {'success': False, 'error': str(e)}
