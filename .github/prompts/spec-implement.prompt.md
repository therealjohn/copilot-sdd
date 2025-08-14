---
mode: agent
tools: ['problems', 'runCommands', 'editFiles']
---

## Context

1. Run this terminal command to get the Current spec: !`cat spec/.current-spec 2>/dev/null`
2. Run this terminal command to check if tasks are approved: !`test -f spec/$(cat spec/.current-spec)/.tasks-approved && echo "Yes" || echo "No"`

## Current Tasks
Run this terminal command to display current tasks:

`if [ -f "spec/$(cat spec/.current-spec)/tasks.md" ]; then
    echo "=== Phase Overview ==="
    grep "^## Phase" "spec/$(cat spec/.current-spec)/tasks.md"
    echo ""
    echo "=== Incomplete Tasks ==="
    grep "^- \[ \]" "spec/$(cat spec/.current-spec)/tasks.md" | head -20
`

## Your Task

1. Verify all phases are approved
2. If phase number provided (${input:phase}), focus on that phase
3. Display current incomplete tasks
4. Create an implementation session log
5. Guide user to:
   - Work on tasks sequentially
   - Update task checkboxes as completed
   - Commit changes regularly
6. Verify there are no problems with the `problems` tool after each significant change.
7. Remind about using editFiles tool to update tasks.md

Start implementing based on the task list! Run any tests that were created to validate changes. 