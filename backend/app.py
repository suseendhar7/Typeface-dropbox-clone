from flask import Flask, request, jsonify, send_from_directory, abort
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from werkzeug.utils import secure_filename
import os
from models import db, File
from utils import allowed_file, generate_unique_filename, get_file_mime_type, allowed_mime_type

UPLOAD_FOLDER = 'uploads'
DATABASE_URL = os.environ.get('DATABASE_URL', 'sqlite:///dropbox_clone.db')

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
CORS(app)

db.init_app(app)

with app.app_context():
    db.create_all()

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part in the request'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected for uploading'}), 400
    if file and allowed_file(file.filename):
        original_filename = secure_filename(file.filename)
        unique_filename = generate_unique_filename(original_filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], unique_filename)
        
        file.save(file_path)
        
        mime_type = get_file_mime_type(file_path)
        if not allowed_mime_type(mime_type):
            os.remove(file_path)
            return jsonify({'error': 'File type not supported'}), 400
            
        file_record = File(
            filename=unique_filename,
            original_filename=original_filename,
            file_path=file_path,
            file_size=os.path.getsize(file_path),
            mime_type=mime_type
        )
        db.session.add(file_record)
        db.session.commit()
        return jsonify({'message': 'File uploaded successfully', 'file': file_record.to_dict()}), 201
    return jsonify({'error': 'File type not allowed'}), 400

@app.route('/files', methods=['GET'])
def list_files():
    files = File.query.all()
    return jsonify([file.to_dict() for file in files]), 200

@app.route('/download/<int:file_id>', methods=['GET'])
def download_file(file_id):
    file = File.query.get(file_id)
    if not file:
        return jsonify({'error': 'File not found'}), 404
    return send_from_directory(app.config['UPLOAD_FOLDER'], file.filename, as_attachment=True)

@app.route('/view/<int:file_id>', methods=['GET'])
def view_file(file_id):
    file = File.query.get(file_id)
    if not file:
        return jsonify({'error': 'File not found'}), 404
    try:
        with open(os.path.join(app.config['UPLOAD_FOLDER'], file.filename), 'rb') as f:
            file_content = f.read()
        return jsonify({'filename': file.original_filename, 'content': file_content.decode('latin1')}), 200
    except Exception as e:
        return jsonify({'error': 'Could not read file', 'details': str(e)}), 500

if __name__ == '__main__':
    if not os.path.exists(UPLOAD_FOLDER):
        os.makedirs(UPLOAD_FOLDER)
    app.run(host='0.0.0.0', port=5001, debug=True)
