"""Health-check Lambda handler."""

from __future__ import annotations

import logging
import os
from typing import Any

from schemas.errors import json_response

logger = logging.getLogger(__name__)
logger.setLevel(os.environ.get("LOG_LEVEL", "INFO"))

SERVICE_NAME = "secret-santa-sorted-api"


def _extract_request_id(event: dict[str, Any], context: Any) -> str:
    """Resolve a correlation ID from API Gateway or Lambda context."""
    request_context = event.get("requestContext") or {}
    if isinstance(request_context, dict):
        request_id = request_context.get("requestId")
        if isinstance(request_id, str) and request_id:
            return request_id

    aws_request_id = getattr(context, "aws_request_id", None)
    if isinstance(aws_request_id, str) and aws_request_id:
        return aws_request_id

    return "unknown"


def lambda_handler(event: dict[str, Any] | None, context: Any) -> dict[str, Any]:
    """Return service health metadata without logging sensitive request headers."""
    safe_event = event if isinstance(event, dict) else {}
    request_id = _extract_request_id(safe_event, context)
    logger.info("Health check handled request_id=%s", request_id)

    return json_response(
        200,
        {
            "status": "ok",
            "service": SERVICE_NAME,
            "requestId": request_id,
        },
    )
