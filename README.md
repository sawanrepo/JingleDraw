# Secret Santa, Sorted

A privacy-first Secret Santa web application for groups of friends and families, supporting budgets, private wishlists, prohibited giver-recipient pairs, secure recipient reveals, and low-disruption late participant withdrawals.

## Key Capabilities

- **Constraint-aware bipartite matching:** Uses randomized Hopcroft–Karp matching (`secrets` module) and an independent assignment validator to guarantee one-to-one assignments with zero self-matches and zero prohibited pairs.
- **Strict privacy boundaries:** Organizers administer events without gaining visibility into other participants' recipients or unrelated wishlists. All authorization is enforced server-side using verified Cognito JWT subjects.
- **Minimum-disruption dropout recovery:** Attempts a direct bridge first when a participant withdraws, falling back to constrained rematching over the smallest feasible affected subset while protecting already-revealed assignments.
- **Atomic state management:** Uses DynamoDB conditional writes and `TransactWriteItems` with assignment versioning to prevent duplicate draws, partial writes, and concurrent withdrawal races.

## Product Limits

- **Maximum 95 active participants per event:** DynamoDB `TransactWriteItems` supports up to 100 actions and a 4 MB payload per transaction. Because a draw or dropout repair transaction writes assignment rows alongside event, participant, and audit updates (`N + 2` or `N + 3` actions), events are capped at 95 active participants to preserve an operational safety buffer.

## Architecture

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, AWS Amplify Auth (`frontend/`)
- **Backend:** Python 3.12 on AWS Lambda behind Amazon API Gateway HTTP API (`backend/`)
- **Auth & Data:** Amazon Cognito User Pool + Amazon DynamoDB (`Events`, `Participants`, `Restrictions`, `Wishlists`, `Assignments`, `Audit`)
- **Infrastructure:** AWS SAM (`infrastructure/template.yaml`)

## Repository Structure

```text
├── frontend/          # React + TypeScript + Vite web application
├── backend/           # Python Lambda handlers, domain logic, repositories, tests
├── infrastructure/    # AWS SAM template
├── docs/              # Technical decisions and API contract documentation
├── LICENSE
└── README.md
```

## Local Development

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Run frontend checks:

```bash
cd frontend
npm run lint
npm run build
npm test
```

### Backend

```bash
cd backend
python -m venv .venv
# Windows PowerShell: .venv\Scripts\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
pytest
ruff check .
```

## Documentation

- [Architecture & Engineering Decisions](docs/decisions.md)
- [API Contract](docs/api-contract.md)
