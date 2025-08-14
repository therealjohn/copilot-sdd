---
mode: agent
tools: ['runCommands', 'editFiles', 'appstack-server']
---

## Context

First, verify a spec was initialized with this terminal command: `cat spec/.current-spec 2>/dev/null || echo "No active spec"`
If there is an active spec, get Spec directory contents with this terminal command: `ls -la spec/$(cat spec/.current-spec 2>/dev/null)/ 2>/dev/null || echo "Spec not found"`

## Your Task

For the current active specification:

1. Check if spec.md exists
2. If not, use the appstack-server tools with the ${input:idea} to create a new spec file
3. If it exists, display current content and suggest improvements
4. Remind user to use `/spec-approve spec` when ready

Use the editFiles tool to create/update the spec.md file.