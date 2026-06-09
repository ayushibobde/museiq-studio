# MuseIQ Studio Architecture

## High-Level Flow

```text
User Idea
  ↓
React Creative Workspace
  ↓
Node/Express API
  ↓
Foundry IQ-style Retrieval Layer
  ↓
Cited Context
  ↓
Local Demo Generator OR Azure OpenAI
  ↓
Creative Pack UI
```

## Components

### Frontend

The React app captures idea, audience, tone, format, and IQ mode. It renders the generated creative pack in separate cards for better demo storytelling.

### Backend

The Express server validates input, retrieves grounding context, calls Azure OpenAI if configured, and falls back to a local generator if no credentials are available.

### Microsoft IQ Layer

The current implementation uses `server/data/knowledge-base.json` to simulate Foundry IQ behavior:

- retrieve relevant trusted knowledge
- attach citations
- ground generated outputs
- avoid hallucination-prone blank generation

For production, replace this with Foundry IQ knowledge bases backed by Azure AI Search or Foundry Agent Service.

### MCP Server

The optional MCP server lets Copilot in VS Code call MuseIQ helper tools from chat. This helps the project align with the challenge suggestion to explore MCP integrations.

## Security

- No API keys in Git
- `.env` is ignored
- Demo data only
- No PII or customer data
- Backend validates request payloads with Zod
