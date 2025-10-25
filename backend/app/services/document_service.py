"""Compatibility shim for document service.

This module re-exports the working implementation from
`app.services.document_service_impl` so existing imports that reference
`app.services.document_service` keep working while the implementation
is kept in a safe, clean file.
"""

from app.services.document_service_impl import document_service  # noqa: F401

