# Dropbox Clone - Full Stack Application

A simplified Dropbox-like application built with React (frontend) and Flask (backend), allowing users to upload, view, and download files through a modern web interface.

## Features

### Backend API
- **Upload File**: POST `/upload` - Upload files with validation
- **List Files**: GET `/files` - Get all uploaded files
- **Download File**: GET `/download/:id` - Download a specific file
- **View File**: GET `/view/:id` - View file content (for supported formats)

### Frontend
- Modern React interface with Mantine UI components
- Drag & drop file upload functionality
- File list with sorting and filtering
- File preview for supported formats (txt, json, images)
- Responsive design

### Supported File Types
- Text files: `.txt`, `.json`, `.csv`
- Images: `.jpg`, `.jpeg`, `.png`, `.gif`
- Documents: `.pdf`, `.docx`, `.xlsx`

## Tech Stack

### Backend
- **Flask**: Web framework
- **SQLAlchemy**: ORM for database operations
- **PostgreSQL**: Production database (SQLite for development)
- **python-magic**: File type detection

### Frontend
- **React 18**: Frontend framework
- **TypeScript**: Type safety
- **Mantine**: Modern UI component library
- **Axios**: HTTP client

### Infrastructure
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Quick Start

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <your-repo-url>
cd susi
```

2. Start all services:
```bash
docker-compose up --build
```

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5001

### Manual Setup

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the Flask application:
```bash
python app.py
```

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

## API Documentation

### Upload File
```http
POST /upload
Content-Type: multipart/form-data

Form Data:
- file: (binary file)
```

### Get All Files
```http
GET /files
```

Response:
```json
[
  {
    "id": 1,
    "filename": "document.pdf",
    "file_size": 1024000,
    "mime_type": "application/pdf",
    "upload_date": "2024-01-01T12:00:00"
  }
]
```

### Download File
```http
GET /download/{file_id}
```

### View File Content
```http
GET /view/{file_id}
```

## File Storage

- Files are stored locally in the `backend/uploads` directory
- File metadata is stored in PostgreSQL/SQLite database
- Unique filenames are generated to prevent conflicts

## Security Features

- File type validation (both extension and MIME type)
- File size limits (5MB max)
- Secure filename handling
- CORS protection

## Development

### Project Structure
```
susi/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── models.py           # Database models
│   ├── utils.py            # Utility functions
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile         # Backend container config
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript interfaces
│   │   └── App.tsx        # Main React component
│   ├── package.json       # Node.js dependencies
│   └── Dockerfile         # Frontend container config
├── docker-compose.yml     # Multi-container setup
└── README.md
```

### Adding New File Types

1. Update `ALLOWED_EXTENSIONS` in `backend/utils.py`
2. Update `ALLOWED_MIME_TYPES` in `backend/utils.py`
3. Update `MIME_TYPES` in `frontend/src/components/FileUpload.tsx`
4. Add preview logic in `FileViewer.tsx` if needed

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
