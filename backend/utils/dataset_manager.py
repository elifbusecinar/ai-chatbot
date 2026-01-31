import json
import re

class DatasetManager:
    def __init__(self):
        self.supported_formats = ['json', 'txt', 'csv']
    
    def process_dataset(self, dataset_content):
        """Dataset içeriğini işle ve context formatına çevir"""
        try:
            # JSON formatında mı kontrol et
            try:
                data = json.loads(dataset_content)
                return self._process_json(data)
            except json.JSONDecodeError:
                # Text formatında işle
                return self._process_text(dataset_content)
        except Exception as e:
            raise Exception(f"Dataset işleme hatası: {str(e)}")
    
    def _process_json(self, data):
        """JSON formatındaki datayı işle"""
        if isinstance(data, dict):
            # Anahtar-değer çiftlerini text formatına çevir
            context = []
            for key, value in data.items():
                context.append(f"{key}: {value}")
            return "\n".join(context)
        elif isinstance(data, list):
            # Liste elemanlarını birleştir
            return "\n".join([str(item) for item in data])
        else:
            return str(data)
    
    def _process_text(self, text):
        """Text formatındaki datayı işle"""
        # Temizleme işlemleri
        text = re.sub(r'\s+', ' ', text)  # Fazla boşlukları temizle
        text = text.strip()
        return text
    
    def save_dataset(self, content, filename):
        """Dataset'i dosyaya kaydet"""
        try:
            with open(filename, 'w', encoding='utf-8') as f:
                if isinstance(content, (dict, list)):
                    json.dump(content, f, ensure_ascii=False, indent=2)
                else:
                    f.write(content)
            return True
        except Exception as e:
            raise Exception(f"Dataset kaydetme hatası: {str(e)}")
    
    def load_dataset(self, filename):
        """Dataset'i dosyadan yükle"""
        try:
            with open(filename, 'r', encoding='utf-8') as f:
                content = f.read()
            return self.process_dataset(content)
        except Exception as e:
            raise Exception(f"Dataset yükleme hatası: {str(e)}")
