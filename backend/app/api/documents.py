from fastapi import APIRouter, UploadFile, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models import models
from app.services.document_service_impl import document_service

router = APIRouter()

@router.post("/documents/upload")
async def upload_document(
    file: UploadFile,
    db: Session = Depends(get_db)
):
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    content = await file.read()
    result = await document_service.process_document(content, file.filename)
    
    # Store document metadata in database
    db_document = models.Document(**result)
    db.add(db_document)
    db.commit()
    db.refresh(db_document)
    
    return db_document

@router.get("/documents/search")
async def search_documents(
    query: str,
    db: Session = Depends(get_db)
):
    results = document_service.search_documents(query)
    return results