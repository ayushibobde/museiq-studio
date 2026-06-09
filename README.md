# MuseIQ Studio

**Tagline:** Turn ideas into stories, designs, and creative experiences with AI-powered intelligence.

MuseIQ Studio is a hackathon-ready creative web app for the **Microsoft League Creative Apps with GitHub Copilot** challenge. It helps creators generate a complete creative pack from a single idea: story concept, campaign posts, visual direction, interaction/game idea, image prompts, and implementation notes.

## Why this fits the challenge

- **Creative Application:** Generates stories, visuals, prompts, social content, and interactive app/game concepts.
- **GitHub Copilot Usage:** Includes a documented Copilot development log in `ai-usage/copilot-usage.md`.
- **Microsoft IQ Integration:** Includes a Foundry IQ-style grounding layer that retrieves permission-safe knowledge with citations before generating ideas. You can run it with demo knowledge or connect it to Azure/OpenAI services later.
- **MCP Friendly:** Includes an optional local MCP server so Copilot in VS Code can use MuseIQ tools.

## Core Features

1. Guided idea-to-creative-pack generator
2. Interactive starter templates for stories, games, design, and campaigns
3. Brief quality meter with live prompt preview
4. Tone, format, and IQ mode chip controls
5. Grounded context retrieval with citations
6. Tabbed output viewer for story, social, design, game, prompts, build notes, and IQ citations
7. Copy buttons for every generated section
8. Export generated pack as Markdown or JSON
9. Loading/skeleton state for a polished studio experience
10. Optional Azure OpenAI integration
11. Optional MCP server for VS Code Copilot

## Tech Stack

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express
- AI Layer: Local deterministic generator by default, optional Azure OpenAI
- Microsoft IQ Layer: Foundry IQ-style knowledge retrieval with citations
- Copilot Extension Path: MCP server under `mcp-server/`

## User Experience Highlights

The latest UI is designed to feel like a real creative studio:

- Click a starter card to instantly fill the brief.
- Use **Surprise Me** to generate a fresh demo-ready idea.
- Watch the brief quality score improve as you add context.
- Review the live MuseIQ brief before generating.
- Navigate generated output through simple tabs.
- Copy individual sections or export the full pack for submission/demo use.

## Run Locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:8787
```

## Optional Azure OpenAI Mode

Update `.env` with:

```bash
AZURE_OPENAI_ENDPOINT=https://YOUR-RESOURCE.openai.azure.com
AZURE_OPENAI_API_KEY=YOUR_KEY_HERE
AZURE_OPENAI_DEPLOYMENT=YOUR_DEPLOYMENT_NAME
AZURE_OPENAI_API_VERSION=2024-10-21
```

If these values are missing, MuseIQ uses a safe local demo generator.

## Optional MCP Setup for VS Code

The repo includes `.vscode/mcp.json`. After installing dependencies, run Copilot Chat in VS Code and connect the local MCP server.

```bash
npm run mcp
```

## Submission Checklist

- [ ] Push this repo to GitHub
- [ ] Add screenshots or a short demo video
- [ ] Keep `.env` out of Git
- [ ] Include `ai-usage/copilot-usage.md`
- [ ] Mention Foundry IQ-style grounding layer in README/demo
- [ ] Enable GitHub secret scanning/push protection

## Demo Pitch

MuseIQ Studio is an AI creative workspace that transforms a rough idea into a grounded creative pack. Unlike generic content generators, MuseIQ first retrieves relevant context from a knowledge layer inspired by Microsoft Foundry IQ, then generates creative outputs with citations, helping creators stay imaginative without losing meaning, audience fit, or brand consistency.
