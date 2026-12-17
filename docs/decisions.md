# Architecture & Engineering Decisions

This document records permanent technical and product design decisions for **Secret Santa, Sorted**.

## 1. Participant Identity
- `participantId` and `organizerId` are always the user's Amazon Cognito `sub` claim derived from the verified JWT context.
- Separate random participant IDs are never generated, and client-supplied identity fields are never trusted for authorization.

## 2. Cognito Ownership
- AWS SAM owns and provisions the Amazon Cognito User Pool and public SPA App Client (without a client secret).
- The React frontend configures AWS Amplify Auth using outputs from the SAM stack rather than provisioning a second Cognito pool.

## 3. Initial Event State
- Events are created directly in the `OPEN` state.
- `DRAFT` states and an explicit `/open` transition endpoint are omitted so event setup follows a single `OPEN -> DRAWN -> COMPLETED` (or terminal `CANCELLED`) lifecycle.

## 4. Restriction Storage
- Each prohibited directed pair is stored as an independent item in the `Restrictions` table, partitioned by `eventId` with sort key `giverId#recipientId`.
- A mutual restriction creates two directed items atomically rather than embedding restriction lists inside participant records, preventing read-modify-write races.

## 5. Organizer Participation
- Creating an event atomically inserts the organizer's own row in `Participants` with `role=ORGANIZER` and `participantId=organizerId`.
- This allows the organizer to participate in draws, wishlists, and recipient reveals while remaining strictly restricted from viewing other participants' assignments or unrelated wishlists.

## 6. Audit Log and Withdrawal Locking
- Six logical DynamoDB tables are used: `Events`, `Participants`, `Restrictions`, `Wishlists`, `Assignments`, and `Audit`.
- `Audit` is append-only from application code and never stores complete assignment mappings, recipient IDs, or wishlist contents.
- `Events` includes a conditional `pendingWithdrawal` operation marker (with lease/expiry metadata) to serialize dropout repair operations without storing recipient mappings on the event item.

## 7. Event Discovery
- The application does not provide a cross-event `My Events` listing page or maintain a `userId` Global Secondary Index solely for event indexing.
- Participants access and bookmark their event directly by its event URL.

## 8. Event Settings and Deadline
- The exchange deadline is informational and displayed to members, not enforced as an automated lock or trigger.
- Event settings (name, budget, currency, deadline) are immutable after creation; `PATCH /events` is omitted.

## 9. Error Envelope and Response Allowlists
- Every non-2xx application error uses the JSON envelope `{"error":{"code":"...","message":"..."}}`.
- API handlers serialize explicit allowlisted fields only and never return raw DynamoDB items.
- `GET /events/{eventId}` never exposes `inviteTokenHash`.
- `GET /events/{eventId}/participants` omits restriction pairs, `forbiddenRecipientIds`, wishlist contents, and assignment data.

## 10. Testing Strategy
- Backend domain and repository tests use `pytest` and `moto` for fast isolated verification.
- Critical DynamoDB `TransactWriteItems` and conditional-write semantics are additionally verified with an isolated live AWS smoke test.
- Frontend component and user-flow tests use `Vitest` and React Testing Library.
