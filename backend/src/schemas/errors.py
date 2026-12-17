"""Standard HTTP JSON response and error-envelope helpers."""

from __future__ import annotations

import json
from typing import Any

DEFAULT_JSON_HEADERS: dict[str, str] = {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
}


def json_response(status_code: int, payload: dict[str, Any]) -> dict[str, Any]:
    """Build an API Gateway HTTP API v2 JSON response."""
    return {
        "statusCode": status_code,
        "headers": dict(DEFAULT_JSON_HEADERS),
        "body": json.dumps(payload),
    }


def error_response(status_code: int, code: str, message: str) -> dict[str, Any]:
    """Build a standard error-envelope JSON response."""
    return json_response(
        status_code,
        {
            "error": {
                "code": code,
                "message": message,
            }
        },
    )
