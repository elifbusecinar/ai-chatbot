from flask import Blueprint, request, jsonify
from models.chatbot import Chatbot
from utils.dataset_manager import DatasetManager
import time

chat_bp = Blueprint('chat', __name__)
chatbot_instances = {}  # Session-based chatbot instances

def get_chatbot(session_id, api_key=None):
    """Get or create chatbot instance by session ID"""
    if session_id not in chatbot_instances:
        chatbot_instances[session_id] = Chatbot(api_key)
    elif api_key and api_key != chatbot_instances[session_id].api_key:
        # Recreate chatbot with new API key
        chatbot_instances[session_id] = Chatbot(api_key)
    return chatbot_instances[session_id]

@chat_bp.route('/chat', methods=['POST'])
def chat():
    """Main chat endpoint"""
    try:
        data = request.json
        user_message = data.get('message', '')
        session_id = data.get('session_id', 'default')
        api_key = data.get('api_key')
        use_history = data.get('use_history', True)
        
        if not user_message:
            return jsonify({'error': 'Message cannot be empty'}), 400
        
        chatbot = get_chatbot(session_id, api_key)
        
        # Get response
        result = chatbot.get_response(user_message, use_history)
        
        response = {
            'success': result['success'],
            'message': result.get('message', ''),
            'timestamp': time.time(),
            'session_id': session_id
        }
        
        if 'tokens_used' in result:
            response['tokens_used'] = result['tokens_used']
        
        if 'error' in result:
            response['error'] = result['error']
            return jsonify(response), 500
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e),
            'message': 'Server error occurred'
        }), 500

@chat_bp.route('/history/<session_id>', methods=['GET'])
def get_history(session_id):
    """Get conversation history"""
    try:
        if session_id not in chatbot_instances:
            return jsonify({'history': []}), 200
        
        chatbot = chatbot_instances[session_id]
        history = chatbot.get_history()
        
        return jsonify({
            'success': True,
            'history': history,
            'session_id': session_id
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@chat_bp.route('/clear/<session_id>', methods=['POST'])
def clear_history(session_id):
    """Clear conversation history"""
    try:
        if session_id in chatbot_instances:
            chatbot_instances[session_id].clear_history()
        
        return jsonify({
            'success': True,
            'message': 'Conversation history cleared',
            'session_id': session_id
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@chat_bp.route('/dataset', methods=['POST'])
def upload_dataset():
    """Upload custom dataset"""
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        dataset_content = data.get('dataset', '')
        
        if not dataset_content:
            return jsonify({'error': 'Dataset content cannot be empty'}), 400
        
        # Process and save dataset
        dataset_manager = DatasetManager()
        processed_data = dataset_manager.process_dataset(dataset_content)
        
        # Add to chatbot as context
        chatbot = get_chatbot(session_id)
        chatbot.set_custom_context(processed_data)
        
        return jsonify({
            'success': True,
            'message': 'Dataset uploaded successfully',
            'session_id': session_id
        }), 200
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500
