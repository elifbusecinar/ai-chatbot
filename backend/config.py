import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    OPENAI_MODEL = os.getenv('OPENAI_MODEL', 'gpt-3.5-turbo')
    MAX_TOKENS = int(os.getenv('MAX_TOKENS', 500))
    TEMPERATURE = float(os.getenv('TEMPERATURE', 0.7))
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', '*').split(',')
    DATASET_PATH = os.getenv('DATASET_PATH', 'data/custom_dataset.json')
    DEMO_MODE = os.getenv('DEMO_MODE', 'False').lower() == 'true'
