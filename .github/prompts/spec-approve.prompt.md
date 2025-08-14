---
mode: agent
tools: ['runCommands', 'editFiles']
---

## Context

1. Run this terminal command first to check for the current spec: `cat spec/.current-spec 2>/dev/null`
2. Run this terminal command to get the current spec directory: `ls -la spec/$(cat spec/.current-spec)/ 2>/dev/null`

## Your Task

For the phase "${input:phaseName}":

1. Verify the phase file exists (spec.md, plan.md, or tasks.md)
2. Create approval marker file: `.${input:phaseName}-approved`
3. Inform user about next steps:
   - After spec → plan phase
   - After plan → tasks phase
   - After tasks → implementation
4. If invalid phase name, show valid options

Use editFiles tool to create approval markers.