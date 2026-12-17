"""Unit tests for the health-check handler and error envelope."""

from __future__ import annotations

import json
from types import SimpleNamespace

from moto import mock_aws

from handlers.health import SERVICE_NAME, lambda_handler
from schemas.errors import error_response


def test_health_handler_returns_ok_with_api_gateway_request_id() -> None:
    event = {
        "requestContext": {"requestId": "req-123"},
        "headers": {"authorization": "Bearer secret-jwt"},
    }

    response = lambda_handler(event, None)

    assert response["statusCode"] == 200
    assert response["headers"]["Content-Type"] == "application/json"
    body = json.loads(response["body"])
    assert body == {
        "status": "ok",
        "service": SERVICE_NAME,
        "requestId": "req-123",
    }


def test_health_handler_falls_back_to_lambda_context_request_id() -> None:
    context = SimpleNamespace(aws_request_id="lambda-456")

    response = lambda_handler({}, context)

    assert response["statusCode"] == 200
    body = json.loads(response["body"])
    assert body["requestId"] == "lambda-456"


def test_error_response_uses_standard_envelope() -> None:
    response = error_response(403, "FORBIDDEN", "Access denied.")

    assert response["statusCode"] == 403
    assert response["headers"]["Cache-Control"] == "no-store"
    assert json.loads(response["body"]) == {
        "error": {
            "code": "FORBIDDEN",
            "message": "Access denied.",
        }
    }


@mock_aws
def test_moto_environment_is_available() -> None:
    import boto3

    client = boto3.client("dynamodb", region_name="us-east-1")
    assert client.list_tables()["TableNames"] == []
