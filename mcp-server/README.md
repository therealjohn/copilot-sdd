# SDD Prompts MCP Server

This is a Model Context Protocol (MCP) server that exposes the Spec-Driven Development prompts from the `.github/prompts/` directory.

## Installation

1. Install dependencies:
```bash
cd mcp-server
npm install
```

2. Test the server:
```bash
npm test
```

3. Start the server:
```bash
npm start
```

## Configuration

### For Claude Desktop

Add this to your Claude Desktop MCP settings:

```json
{
  "mcpServers": {
    "sdd-prompts": {
      "command": "node",
      "args": ["path/to/copilot-sdd/mcp-server/server.js"]
    }
  }
}
```

### For Other MCP Clients

Use the provided `mcp-config.json` in the root directory, or configure your client to run:
- **Command**: `node`
- **Args**: `["./mcp-server/server.js"]`
- **Working Directory**: Path to this repository

## Available Prompts

The server exposes these prompts:

- `sdd-init` - Initialize a new feature specification
- `sdd-new` - Create detailed feature requirements  
- `sdd-plan` - Design technical implementation plan
- `sdd-tasks` - Break down work into actionable tasks
- `sdd-implement` - Guide implementation execution
- `sdd-deploy` - Deploy to Azure cloud
- `sdd-approve` - Approve phases and move to next step
- `sdd-status` - View progress across all specifications

## Arguments

Prompts automatically detect arguments from `${input:argumentName}` patterns in the prompt files. For example:

- `sdd-init` expects `featureName` argument
- `sdd-new` expects `idea` argument  
- `sdd-approve` expects `phaseName` argument

## Development

- `npm start` - Start the server
- `npm test` - Run tests
- `npm run dev` - Start with debugging enabled

## How It Works

1. **Prompt Loading**: Reads all `.prompt.md` files from `.github/prompts/`
2. **Frontmatter Parsing**: Extracts YAML frontmatter (tools, mode, etc.)
3. **Argument Detection**: Finds `${input:...}` patterns for dynamic arguments
4. **MCP Protocol**: Exposes prompts via standard MCP list/get operations
5. **Substitution**: Replaces argument placeholders when serving prompts
