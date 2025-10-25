from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import documents, workflows, llm, embeddings
from app.core.config import settings

app = FastAPI(title="Workflow Builder API")

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(documents.router, prefix="/api", tags=["documents"])
app.include_router(workflows.router, prefix="/api", tags=["workflows"])
app.include_router(llm.router, prefix="/api", tags=["llm"])
app.include_router(embeddings.router, prefix="/api", tags=["embeddings"])

@app.get("/")
async def root():
    return {"message": "Welcome to Workflow Builder API"}