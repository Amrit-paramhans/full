import fitz
from typing import List, Dict, Any
import chromadb
from chromadb.config import Settings as ChromaSettings
import time
import logging

from app.core.config import settings


class DocumentServiceImpl:
    """Service for extracting and storing documents in ChromaDB.

    Lazily creates the Chroma collection on first use so the app can start even
    if Chroma is still starting.
    """

    def __init__(self):
        cfg = ChromaSettings(
            chroma_api_impl="rest",
            chroma_server_host=settings.CHROMA_HOST,
            chroma_server_http_port=str(settings.CHROMA_PORT),
        )
        self.client = chromadb.Client(cfg)
        self.collection = None

    def ensure_collection(self, max_attempts: int = 10, delay: float = 1.0):
        if self.collection is not None:
            return

        for attempt in range(1, max_attempts + 1):
            try:
                self.collection = self.client.get_or_create_collection("documents")
                logging.info("Connected to ChromaDB and obtained collection 'documents'")
                return
            except Exception as exc:
                logging.warning("ChromaDB not ready (attempt %d/%d): %s", attempt, max_attempts, exc)
                time.sleep(delay)

        raise RuntimeError("Failed to connect to ChromaDB and create/get collection 'documents'")

    def extract_text_from_pdf(self, file_content: bytes) -> str:
        doc = fitz.open(stream=file_content, filetype="pdf")
        text = ""
        for page in doc:
            text += page.get_text()
        return text

    async def process_document(self, file_content: bytes, filename: str) -> Dict[str, Any]:
        text = self.extract_text_from_pdf(file_content)
        self.ensure_collection()
        self.collection.add(
            documents=[text],
            metadatas=[{"filename": filename}],
            ids=[filename]
        )
        return {
            "name": filename,
            "content": text[:200] + "...",
            "embedding_id": filename,
        }

    def search_documents(self, query: str, n_results: int = 5) -> List[Dict[str, Any]]:
        self.ensure_collection()
        results = self.collection.query(
            query_texts=[query],
            n_results=n_results,
        )
        return results


document_service = DocumentServiceImpl()
