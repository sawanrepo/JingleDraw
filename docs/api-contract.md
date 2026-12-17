# API Contract

## Conventions

- **Base Protocol:** HTTPS via Amazon API Gateway HTTP API.
- **Authentication:** All `/events*` endpoints require a valid Cognito JWT in the `Authorization: Bearer <token>` header. Caller identity (`sub`) is extracted solely from the verified API Gateway JWT authorizer context.
- **Health Check:** `GET /health` returns service liveness metadata without requiring event membership.

### Standard Error Envelope

All non-2xx application errors return:

```json
{
  "error": {
    "code": "STRING_ERROR_CODE",
    "message": "Human-readable error description without sensitive internals."
  }
}
```

Common error codes:
- `VALIDATION_ERROR` (`400`)
- `UNAUTHORIZED` (`401`)
- `FORBIDDEN` (`403`)
- `NOT_FOUND` (`404`)
- `CONFLICT` (`409`)
- `INFEASIBLE_MATCHING` (`422`)
- `INTERNAL_ERROR` (`500`)

---

## Privacy & Response Allowlist Rules

1. Handlers must construct response payloads from explicit field allowlists; raw DynamoDB items must never be serialized directly.
2. `GET /events/{eventId}` must never include `inviteTokenHash` or internal operation secrets.
3. `GET /events/{eventId}/participants` must include only public member fields (`participantId`, `displayName`, `city`, `role`, `status`, `joinedAt`, `withdrawnAt`) and must never include `forbiddenRecipientIds`, restriction items, wishlist contents, or assignment mappings.
4. `GET /events/{eventId}/wishlist/{ownerId}` is permitted only for `ownerId == callerId`, or for the caller whose committed current assignment has `recipientId == ownerId` after the draw.
5. No endpoint may return the complete assignment mapping to any participant or organizer.

---

## Endpoints

| Method | Path | Purpose | Required Access |
|---|---|---|---|
| `GET` | `/health` | Service liveness check | Public |
| `POST` | `/events` | Create an `OPEN` event and organizer participant row | Authenticated user |
| `GET` | `/events/{eventId}` | Retrieve allowlisted event metadata | Event member |
| `POST` | `/events/{eventId}/join` | Join an `OPEN` event using a valid invite token | Authenticated user with valid invite |
| `GET` | `/events/{eventId}/participants` | List allowlisted participant details | Event member |
| `GET` | `/events/{eventId}/restrictions` | List configured prohibited directed pairs | Organizer |
| `POST` | `/events/{eventId}/restrictions` | Add a one-way or mutual prohibited pair | Organizer |
| `DELETE` | `/events/{eventId}/restrictions/{pairId}` | Remove a prohibited directed pair | Organizer |
| `PUT` | `/events/{eventId}/wishlist` | Create or update caller's wishlist while `OPEN` | Active participant |
| `GET` | `/events/{eventId}/wishlist/{ownerId}` | Read an authorized wishlist | Owner, or assigned giver after draw |
| `POST` | `/events/{eventId}/draw` | Validate constraints and commit initial draw | Organizer |
| `GET` | `/events/{eventId}/my-assignment` | Reveal caller's own assigned recipient | Active participant/giver after draw |
| `POST` | `/events/{eventId}/withdraw` | Withdraw a participant and compute/commit safe repair | Organizer |
| `POST` | `/events/{eventId}/reassign/confirm` | Confirm a repair affecting a previously revealed assignment | Organizer |

---

## Key Payloads

### `GET /health`

**Response (`200 OK`)**
```json
{
  "status": "ok",
  "service": "secret-santa-sorted-api",
  "requestId": "req-123"
}
```

### Allowlisted Event Response (`GET /events/{eventId}`)
- `eventId`
- `organizerId`
- `name`
- `budgetAmount`
- `currency`
- `deadline`
- `status` (`OPEN` | `DRAWN` | `COMPLETED` | `CANCELLED`)
- `assignmentVersion`
- `hasPendingWithdrawal` (boolean summary only; never exposes recipient mappings)
- `createdAt`
- `updatedAt`

### Allowlisted Participant Item (`GET /events/{eventId}/participants`)
- `participantId` (Cognito `sub`)
- `displayName`
- `city`
- `role` (`ORGANIZER` | `PARTICIPANT`)
- `status` (`ACTIVE` | `WITHDRAWN`)
- `joinedAt`
- `withdrawnAt` (nullable)
