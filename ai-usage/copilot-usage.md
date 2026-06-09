# GitHub Copilot Usage Log

This file documents meaningful GitHub Copilot usage during the MuseIQ Studio development process.

## Prompt 1: React UI Scaffolding

**Prompt used in Copilot Chat:**

```text
Create a React TypeScript creative workspace UI with a hero section, idea form, tone selector, output format selector, and result cards for story, visual direction, social posts, image prompts, and citations.
```

**How Copilot helped:**

Copilot suggested a reusable layout structure and helped speed up the initial form component and result card rendering.

**Human review:**

The generated structure was reviewed and adjusted for accessibility, styling consistency, and challenge-specific wording.

## Prompt 2: Backend API Design

**Prompt used in Copilot Chat:**

```text
Design an Express API endpoint that validates a creative generation request, retrieves relevant knowledge snippets, and returns a creative pack with citations.
```

**How Copilot helped:**

Copilot suggested endpoint structure, validation flow, and response shape.

**Human review:**

Zod validation, safe defaults, and local fallback generation were added manually.

## Prompt 3: Microsoft IQ Grounding Layer

**Prompt used in Copilot Chat:**

```text
Help me model a Foundry IQ-style retrieval layer for a hackathon demo using local JSON knowledge snippets and citation IDs.
```

**How Copilot helped:**

Copilot suggested using a local JSON knowledge base, keyword scoring, and citations.

**Human review:**

The retrieval scoring was simplified for demo clarity and the citation format was made visible in the UI.

## Prompt 4: MCP Server Boilerplate

**Prompt used in Copilot Chat:**

```text
Create a small MCP server that exposes tools for generating a creative brief and returning Foundry IQ demo context.
```

**How Copilot helped:**

Copilot provided initial server shape and tool ideas.

**Human review:**

Tool names, descriptions, and output payloads were aligned with the MuseIQ story.

## Prompt 5: Security Review

**Prompt used in Copilot Chat:**

```text
Review this repo checklist for hackathon security: env files, secrets, demo data, customer data, and GitHub push protection.
```

**How Copilot helped:**

Copilot identified key security checklist items to include in documentation.

**Human review:**

The checklist was tailored to the Microsoft League challenge instructions.
