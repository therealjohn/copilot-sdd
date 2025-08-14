# Spec-Driven Development for GitHub Copilot Chat

This repository contains a collection of GitHub Copilot Chat prompts that enable **Spec-Driven Development** (SDD) - a structured approach to building software where you define clear specifications before implementation.

## What is Spec-Driven Development?

Spec-Driven Development is a methodology where you:
1. **Specify** what you want to build with detailed requirements
2. **Plan** the architecture and technical approach
3. **Break down** work into concrete, actionable tasks
4. **Implement** using test-driven development practices
5. **Deploy** to production with confidence

This approach reduces scope creep, improves code quality, and ensures you build exactly what's needed.

## About This Project

This repository is a **proof of concept** that adapts spec-driven development principles for GitHub Copilot Chat in VS Code. It builds upon excellent foundational work from:

- **[spec-based-claude-code](https://github.com/papaoloba/spec-based-claude-code#workflow-example)** - The original spec-based development workflow for Claude, which demonstrated how AI assistants can guide structured software development through clear phases and quality gates.

- **[sdd](https://github.com/localden/sdd)** - Spec-driven development patterns and methodologies that emphasize requirements clarity and systematic implementation approaches.

This implementation adapts these concepts specifically for GitHub Copilot Chat's prompt system, leveraging VS Code's integrated development environment and Azure deployment capabilities. The goal is to bring the rigor and clarity of specification-driven development to the GitHub Copilot ecosystem while maintaining the conversational and iterative nature that makes AI-assisted coding productive.

## The SDD Prompts

The `.github/prompts/` directory contains specialized prompts for each phase:

| Prompt | Purpose | Creates |
|--------|---------|---------|
| `spec-init.prompt.md` | Initialize a new feature specification | Spec directory structure |
| `spec-new.prompt.md` | Create detailed feature requirements | `spec.md` with user stories & acceptance criteria |
| `spec-plan.prompt.md` | Design technical implementation plan | `plan.md` with architecture & technology decisions |
| `spec-tasks.prompt.md` | Break down work into actionable tasks | `tasks.md` with TDD workflow |
| `spec-implement.prompt.md` | Guide implementation execution | Implementation session tracking |
| `spec-deploy.prompt.md` | Deploy to Azure cloud | Live application deployment |

Supporting prompts:
- `spec-approve.prompt.md` - Approve phases and move to next step
- `spec-status.prompt.md` - View progress across all specifications

## Example Workflow

Let's walk through building a "User Registration API" using the SDD approach:

### 1. Initialize (`/spec-init`)

Start by creating a new specification:

```
/spec-init featureName:user-registration-api
```

**What happens:** Creates `spec/001-user-registration-api/` directory with initial README.md and sets it as the current active spec.

### 2. New Specification (`/spec-new`)

Define what you want to build:

```
/spec-new idea:Build a REST API that allows users to register accounts with email/password, validates input, stores user data securely, and returns appropriate success/error responses
```

**What happens:** Creates detailed `spec.md` with:
- User stories and acceptance criteria
- Functional & non-functional requirements
- API contracts and data models
- Success metrics

### 3. Approve Spec (`/spec-approve`)

Review and approve the specification:

```
/spec-approve phaseName:spec
```

**What happens:** Creates `.spec-approved` marker file, unlocking the planning phase.

### 4. Plan Implementation (`/spec-plan`)

Design the technical solution:

```
/spec-plan
```

**What happens:** Creates comprehensive `plan.md` with:
- Architecture diagrams and technology stack
- Database schema and API design
- Security and performance considerations
- Deployment architecture

### 5. Approve Plan (`/spec-approve`)

Lock in the technical approach:

```
/spec-approve phaseName:plan
```

**What happens:** Creates `.plan-approved` marker file, enabling task breakdown.

### 6. Create Tasks (`/spec-tasks`)

Break work into concrete, testable tasks:

```
/spec-tasks
```

**What happens:** Creates detailed `tasks.md` with:
- Test-driven development workflow
- Parallel and sequential task dependencies
- Exact file paths for each deliverable
- Phase-based implementation approach

### 7. Approve Tasks (`/spec-approve`)

Finalize the implementation roadmap:

```
/spec-approve phaseName:tasks
```

**What happens:** Creates `.tasks-approved` marker file, enabling implementation.

### 8. Implement (`/spec-implement`)

Execute the implementation plan:

```
/spec-implement
```

**What happens:** 
- Guides you through tasks in proper order
- Ensures tests are written before implementation
- Tracks progress and maintains quality standards

### 9. Deploy (`/spec-deploy`)

Ship to production:

```
/spec-deploy
```

**What happens:** Uses Azure tools to deploy your application with proper infrastructure and monitoring.

## Check Status Anytime

Use `/spec-status` to see progress across all specifications:

```
/spec-status
```

Shows completion status, task progress, and recommended next actions.

## Benefits of This Approach

- **Clarity**: Know exactly what you're building before you start
- **Quality**: Test-driven development ensures robust code
- **Efficiency**: Parallel tasks and clear dependencies optimize workflow
- **Confidence**: Thorough planning reduces surprises and rework
- **Documentation**: Self-documenting process with clear audit trail

## Getting Started

1. Use `/spec-init` to create your first specification
2. Follow the prompts in sequence: new → plan → tasks → implement → deploy
3. Use `/spec-approve` between phases to maintain quality gates
4. Check `/spec-status` anytime to see where you are

The prompts are designed to work with GitHub Copilot Chat in VS Code, leveraging AI assistance while maintaining structure and quality throughout your development process.

## MCP Server Support

[![Install MCP Server in VS Code](https://img.shields.io/badge/VS_Code-Install_MCP_Server-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)](https://vscode.dev/redirect/mcp/install?name=sdd-prompts&config=%7B%22command%22%3A%22node%22%2C%22args%22%3A%5B%22mcp-server%2Fserver.js%22%5D%2C%22cwd%22%3A%22%24%7Bworkspace%7D%22%7D)
[![Clone & Setup](https://img.shields.io/badge/Claude_Desktop-Manual_Setup-FF8C00?style=for-the-badge&logo=anthropic&logoColor=white)](#manual-setup-for-claude-desktop)

This repository also includes a **Model Context Protocol (MCP) server** that makes these prompts available to any MCP-compatible AI client (like Claude Desktop).

### Manual Setup for Claude Desktop

1. Clone this repository:
```bash
git clone https://github.com/your-username/copilot-sdd.git
cd copilot-sdd/mcp-server
npm install
```

2. Test it works:
```bash
npm test
```

3. Add to your Claude Desktop MCP configuration:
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

This makes all SDD prompts (`sdd-init`, `sdd-new`, `sdd-plan`, etc.) available across different AI tools, not just GitHub Copilot Chat.

See [`mcp-server/README.md`](mcp-server/README.md) for detailed setup instructions.
