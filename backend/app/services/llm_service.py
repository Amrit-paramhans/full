from typing import Dict, Any, Optional
import openai
import google.generativeai as genai
from serpapi import GoogleSearch

from app.core.config import settings

class LLMService:
    def __init__(self):
        self.openai_api_key = settings.OPENAI_API_KEY
        openai.api_key = self.openai_api_key
        
        if settings.SERPAPI_API_KEY:
            self.serpapi_key = settings.SERPAPI_API_KEY
        else:
            self.serpapi_key = None

    async def generate_response(
        self,
        query: str,
        context: Optional[str] = None,
        use_web_search: bool = False
    ) -> Dict[str, Any]:
        # Optionally fetch web results
        web_context = ""
        if use_web_search and self.serpapi_key:
            web_context = self._fetch_web_results(query)

        # Construct prompt
        prompt = f"Query: {query}\n\n"
        if context:
            prompt += f"Context: {context}\n\n"
        if web_context:
            prompt += f"Web Search Results: {web_context}\n\n"
        prompt += "Please provide a comprehensive answer based on the available information."

        # Call OpenAI API
        response = await openai.ChatCompletion.acreate(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a helpful assistant."},
                {"role": "user", "content": prompt}
            ]
        )

        return {
            "response": response.choices[0].message.content,
            "context_used": bool(context),
            "web_search_used": bool(web_context)
        }

    def _fetch_web_results(self, query: str) -> str:
        search = GoogleSearch({
            "q": query,
            "api_key": self.serpapi_key
        })
        results = search.get_dict()
        
        # Extract and format organic results
        if "organic_results" in results:
            web_results = []
            for result in results["organic_results"][:3]:
                web_results.append(f"Title: {result['title']}\nSnippet: {result.get('snippet', 'No snippet available')}\n")
            return "\n".join(web_results)
        return ""

llm_service = LLMService()