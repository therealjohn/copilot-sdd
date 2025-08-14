---
mode: agent
tools: ['runCommands', 'editFiles']
---

## Current Spec Status

1. Run this terminal command first to check for current specs: `ls -la spec/ 2>/dev/null | grep "^d" | wc -l | xargs -I {} echo "Total specs: {}"`

## Your Task

Create a new specification directory for the feature: ${input:featureName}. Follow these steps:

1. Determine the next ID number (format: 001, 002, etc.)
2. Create directory: `spec/[ID]-${input:featureName}/`
3. Update `spec/.current-spec` with the new spec directory name ([ID]-${input:featureName})
4. Create a README.md in the new directory with:
   - Feature name
   - Creation date
   - Initial status checklist
5. Inform the user about next steps

Use tools to create directories and files as needed.