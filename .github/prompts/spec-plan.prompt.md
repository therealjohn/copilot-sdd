---
mode: agent
tools: ['runCommands', 'editFiles']
---

## Context

1. First, run this terminal command to get the current spec: `cat spec/.current-spec 2>/dev/null`
2. Next, run this terminal command to check if spec is approved: `test -f spec/$(cat spec/.current-spec)/.spec-approved && echo "Yes" || echo "No"`
3. Next, run this terminal command to list the current directory: `ls -la spec/$(cat spec/.current-spec)/ 2>/dev/null`

## Your Task

1. Verify requirements are approved (look for .spec-approved file)
2. If not approved, inform user to complete the spec first
3. If approved, create/update plan.md by following the next steps.
4. Read and analyze the feature specification to understand:
   - The feature requirements and user stories
   - Functional and non-functional requirements
   - Success criteria and acceptance criteria
   - Any technical constraints or dependencies mentioned
5. Read the [constitution](../memory/constitution.md) to understand constitutional requirements for the plan
6. Read the spec.md file for the current spect to gather all relevant details to inform the implementation plan
7. Create a detailed implementation plan in plan.md that includes:
    Architecture overview (with diagrams)
   - Technology stack decisions
   - Data model and schema
   - API design
   - Security considerations
   - Performance considerations
   - Deployment architecture for App Stack in the current spec file using Azure, following AZD best practices
   - Technical risks and mitigations
8. Use ASCII art or mermaid diagrams where helpful

Use the editFiles tool to create the plan.md document.