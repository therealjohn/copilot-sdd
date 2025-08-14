#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { ListPromptsRequestSchema, GetPromptRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { loadPrompts, getPrompt } from './prompts.js';

class SDDPromptsServer {
  constructor() {
    this.server = new Server({
      name: 'sdd-prompts-server',
      version: '1.0.0',
    }, {
      capabilities: {
        prompts: {}
      }
    });
    
    this.prompts = [];
    this.setupHandlers();
  }

  async initialize() {
    try {
      this.prompts = await loadPrompts();
      console.error(`Loaded ${this.prompts.length} SDD prompts`);
      
      // Log available prompts for debugging
      this.prompts.forEach(prompt => {
        console.error(`  - ${prompt.name}: ${prompt.description}`);
      });
    } catch (error) {
      console.error('Failed to load prompts:', error);
      this.prompts = [];
    }
  }

  setupHandlers() {
    // Handle list prompts request
    this.server.setRequestHandler(ListPromptsRequestSchema, async () => {
      return {
        prompts: this.prompts.map(prompt => ({
          name: prompt.name,
          description: prompt.description,
          arguments: prompt.arguments || []
        }))
      };
    });

    // Handle get prompt request
    this.server.setRequestHandler(GetPromptRequestSchema, async (request) => {
      const { name, arguments: args = {} } = request.params;
      
      try {
        const prompt = await getPrompt(name, args);
        
        if (!prompt) {
          throw new Error(`Prompt not found: ${name}`);
        }

        return {
          messages: [
            {
              role: 'user',
              content: {
                type: 'text',
                text: prompt.content
              }
            }
          ]
        };
      } catch (error) {
        throw new Error(`Failed to get prompt ${name}: ${error.message}`);
      }
    });
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('SDD Prompts MCP Server running');
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.error('Shutting down SDD Prompts MCP Server');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.error('Shutting down SDD Prompts MCP Server');  
  process.exit(0);
});

// Start the server
async function main() {
  const server = new SDDPromptsServer();
  await server.initialize();
  await server.run();
}

main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
