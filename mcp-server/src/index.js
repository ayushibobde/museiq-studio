import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'museiq-mcp-server',
  version: '1.0.0'
});

server.registerTool(
  'generate_creative_brief',
  {
    title: 'Generate Creative Brief',
    description: 'Create a short creative brief for MuseIQ Studio from a raw idea.',
    inputSchema: {
      idea: z.string().min(5),
      audience: z.string().optional(),
      tone: z.string().optional()
    }
  },
  async ({ idea, audience = 'creative users', tone = 'playful' }) => {
    const brief = {
      title: `MuseIQ concept for ${idea}`,
      audience,
      tone,
      hook: `Transform ${idea} into a story, visual system, social campaign, and interactive experience.`,
      buildTasks: [
        'Create React form controls for idea, audience, tone, and format.',
        'Call backend generation API.',
        'Render creative pack cards with citations.',
        'Document Copilot usage in the repository.'
      ]
    };

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(brief, null, 2)
        }
      ]
    };
  }
);

server.registerTool(
  'foundry_iq_demo_context',
  {
    title: 'Foundry IQ Demo Context',
    description: 'Return demo grounding context for a creative app submission.',
    inputSchema: {
      topic: z.string().min(2)
    }
  },
  async ({ topic }) => {
    return {
      content: [
        {
          type: 'text',
          text: `Grounding context for ${topic}: use trusted knowledge before generation, cite retrieved sources, avoid confidential data, and keep outputs demo-safe.`
        }
      ]
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);
