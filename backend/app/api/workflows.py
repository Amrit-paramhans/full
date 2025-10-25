from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Dict, Any, Optional

from app.core.database import get_db
from app.models import models
from app.services.llm_service import llm_service
from app.services.document_service_impl import document_service

router = APIRouter()

@router.post("/workflow/chat")
async def chat_with_workflow(
    workflow_id: int,
    query: str,
    use_web_search: bool = False,
    db: Session = Depends(get_db)
):
    # Get workflow
    workflow = db.query(models.Workflow).filter(models.Workflow.id == workflow_id).first()
    if not workflow:
        raise HTTPException(status_code=404, detail="Workflow not found")
    
    # Get context from knowledge base if configured in workflow
    context = None
    for node in workflow.nodes:
        if node["type"] == "knowledgeBase":
            # Search documents using the query
            search_results = document_service.search_documents(query)
            if search_results:
                context = "\n".join([doc["content"] for doc in search_results])
    
    # Generate response using LLM
    response = await llm_service.generate_response(
        query=query,
        context=context,
        use_web_search=use_web_search
    )
    
    # Store chat history
    chat_history = models.ChatHistory(
        workflow_id=workflow_id,
        query=query,
        response=response["response"],
        context={"context_used": response["context_used"], "web_search_used": response["web_search_used"]}
    )
    db.add(chat_history)
    db.commit()
    
    return response

@router.post("/workflow/validate")
async def validate_workflow(workflow: Dict[str, Any]):
    # Check if workflow structure is valid
    required_components = ["userQuery", "llmEngine", "output"]
    nodes = workflow.get("nodes", [])
    node_types = [node["type"] for node in nodes]
    
    for component in required_components:
        if component not in node_types:
            raise HTTPException(
                status_code=400,
                detail=f"Missing required component: {component}"
            )
    
    return {"status": "valid", "message": "Workflow structure is valid"}