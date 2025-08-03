import os
import uuid
from werkzeug.utils import secure_filename

try:
    import magic
    HAS_MAGIC = True
except ImportError:
    HAS_MAGIC = False

ALLOWED_EXTENSIONS = {
    'txt', 'pdf', 'png', 'jpg', 'jpeg', 'gif', 'json', 'csv', 'docx', 'xlsx'
}

ALLOWED_MIME_TYPES = {
    'text/plain',
    'application/pdf',
    'image/png',
    'image/jpeg',
    'image/gif',
    'application/json',
    'text/csv',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def allowed_mime_type(mime_type):
    return mime_type in ALLOWED_MIME_TYPES

def get_file_mime_type(file_path):
    if HAS_MAGIC:
        mime = magic.Magic(mime=True)
        return mime.from_file(file_path)
    else:
        # Fallback to basic MIME type detection based on file extension
        extension = file_path.lower().split('.')[-1] if '.' in file_path else ''
        mime_map = {
            'txt': 'text/plain',
            'json': 'application/json',
            'csv': 'text/csv',
            'pdf': 'application/pdf',
            'png': 'image/png',
            'jpg': 'image/jpeg',
            'jpeg': 'image/jpeg',
            'gif': 'image/gif',
            'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        }
        return mime_map.get(extension, 'application/octet-stream')

def generate_unique_filename(original_filename):
    extension = original_filename.rsplit('.', 1)[1] if '.' in original_filename else ''
    unique_id = str(uuid.uuid4())
    return f"{unique_id}.{extension}" if extension else unique_id

def format_file_size(size_bytes):
    if size_bytes == 0:
        return "0B"
    size_names = ["B", "KB", "MB", "GB"]
    i = 0
    while size_bytes >= 1024 and i < len(size_names) - 1:
        size_bytes /= 1024.0
        i += 1
    return f"{size_bytes:.1f}{size_names[i]}"
