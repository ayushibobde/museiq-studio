# Submission Notes

## Project Title

MuseIQ Studio: AI-Powered Creative Workspace with GitHub Copilot

## Tagline

Turn ideas into stories, designs, and creative experiences with AI-powered intelligence.

## Short Description

MuseIQ Studio is a creative AI workspace that turns a rough idea into a full creative pack containing a story, visual direction, social posts, image prompts, interactive experience ideas, and implementation notes. It uses a Foundry IQ-style grounding layer to retrieve relevant context and provide citations before generating outputs.

## Problem

Creators often start with a vague idea but struggle to turn it into a complete, polished creative direction. Generic AI tools generate content, but they often miss context, audience fit, and consistency.

## Solution

MuseIQ acts like an AI creative producer. It takes a single idea, grounds it with relevant knowledge, and generates a structured creative pack that can become a web app, social campaign, game, or design concept.

## Microsoft IQ Integration

MuseIQ implements a Foundry IQ-style retrieval layer. The app retrieves trusted context from a knowledge base, attaches citations, and uses that context to guide generation. This can be extended to Foundry IQ knowledge bases, Azure AI Search, and Foundry Agent Service.

## GitHub Copilot Usage

GitHub Copilot was used for:

- React component scaffolding
- API endpoint design
- CSS layout refinement
- Error handling suggestions
- MCP server boilerplate
- README and submission documentation review

See `ai-usage/copilot-usage.md`.

## Demo Script

1. Open the MuseIQ Studio homepage.
2. Enter a rough creative idea.
3. Select audience, tone, output format, and Foundry IQ Demo mode.
4. Click Generate Creative Pack.
5. Show story, social posts, visual direction, game idea, image prompts, and citations.
6. Explain that citations come from the IQ grounding layer.
7. Open `ai-usage/copilot-usage.md` to show meaningful Copilot development usage.
8. Optionally show `.vscode/mcp.json` and MCP server tools.

## Evaluation Mapping

| Requirement | MuseIQ Coverage |
| --- | --- |
| GitHub Copilot usage | Documented in `ai-usage/copilot-usage.md` |
| Microsoft IQ integration | Foundry IQ-style cited grounding layer |
| Creative application | AI creative workspace for stories, visuals, campaigns, and games |
| Thoughtful UX | Polished React workspace with structured output cards |
| Security | `.env`, `.gitignore`, demo data, no secrets |
