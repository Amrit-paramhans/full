# Visual Workflow Builder

A No-Code/Low-Code web application that enables users to visually create and interact with intelligent workflows.

## Features

- Visual workflow builder with drag-and-drop interface
- Document processing with PDF support
- Embeddings generation and storage
- LLM integration (OpenAI GPT/Google Gemini)
- Real-time chat interface
- Workflow validation and execution

## Tech Stack

### Frontend
- React.js + Vite
- React Flow for visual workflow building
- Material UI for components
- TypeScript for type safety

### Backend
- FastAPI (Python)
- ChromaDB for vector storage
- PostgreSQL for metadata storage
- PyMuPDF for PDF processing
- OpenAI/Gemini API integration
- SQLAlchemy ORM

### Infrastructure
- Docker containers
- Docker Compose for local development

## Getting Started

### Prerequisites
- Docker and Docker Compose
- OpenAI API key or Google Gemini API key
- SerpAPI key (optional)

### Environment Setup

1. Clone the repository
2. Create a `.env` file in the root directory with:
   ```env
   OPENAI_API_KEY=your_openai_api_key
   SERPAPI_API_KEY=your_serpapi_api_key
   ```

### Running the Application

1. Start all services:
   ```bash
   docker-compose up
   ```

2. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

## Development

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```

### Backend Development
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or `venv\Scripts\activate` on Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Project Structure

```
.
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/        # Page components
│   │   ├── store/        # State management
│   │   └── types/        # TypeScript types
│   └── ...
├── backend/               # FastAPI backend
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── core/         # Core functionality
│   │   ├── models/       # Database models
│   │   └── services/     # Business logic
│   └── ...
└── docker-compose.yml    # Docker compose configuration
```

## License

MIT