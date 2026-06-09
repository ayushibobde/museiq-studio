# MuseIQ MCP Server

This optional MCP server exposes MuseIQ tools to GitHub Copilot in VS Code.

## Tools

- `generate_creative_brief` — turns a raw idea into a short implementation brief.
- `foundry_iq_demo_context` — returns demo grounding guidance for a creative app.

## Run

```bash
npm install
npm run mcp
```

VS Code can read `.vscode/mcp.json` from this repository.
