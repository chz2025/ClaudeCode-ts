# ClaudeCode-ts

The core of `Claude Code` is not just "talking to a model in the terminal". It is an Agent Runtime that organizes input handling, context construction, model calls, tool execution, state management, and extension mechanisms into a system that can run continuously. This repository is a TypeScript implementation of that architecture.

The source tree includes the CLI entrypoint, the interactive REPL, the non-interactive execution path, the agent loop, the tool system, the task system, permissions and sandboxing, and key modules such as MCP, plugins, skills, and remote bridge support.

The sections below are organized around the main execution path, the directory layout, key files, and module responsibilities.

## Features

- Interactive terminal assistant: provides a REPL experience in the terminal through Ink/React.
- Non-interactive execution: supports `--print`, batch-style execution, and headless SDK-like flows.
- Agent loop: receives user input, builds context, calls the model, executes tools, and feeds results back into the loop.
- Tool system: exposes shell, file, task, search, MCP, sub-agent, and similar capabilities to the model.
- Command system: supports slash commands, local commands, prompt commands, and skill-backed commands.
- Extension system: supports plugins, skills, MCP servers, resources, and workflows.
- Session and state management: manages message history, task state, permission state, remote bridge state, configuration, and local caches.

## Startup Flow

The main execution path is easiest to understand in this order:

1. `src/entrypoints/cli.tsx`
   The process entrypoint. Handles fast paths and CLI startup routing.
2. `src/main.tsx`
   The main entry. Registers flags, commands, and default actions, and decides whether to run in interactive or non-interactive mode.
3. `src/setup.ts`
   Session-level initialization. Prepares cwd, session state, permissions, config, and workspace context.
4. The app then enters one of two main runtime paths:
   - Interactive mode: `src/interactiveHelpers.tsx` -> `src/replLauncher.tsx` -> `src/screens/REPL.tsx`
   - Non-interactive mode: `src/QueryEngine.ts`
5. Both paths eventually converge on the same core execution logic:
   - `src/utils/processUserInput/processUserInput.ts`
   - `src/query.ts`
   - `src/services/tools/*`
   - `src/services/api/*`

If this is your first time reading the repository, following this chain is much more effective than jumping into `utils/` at random.

## Project Structure

### Repository Root

- `src/`
  Main source tree. Most core logic lives here.
- `scripts/`
  Build, preprocessing, and transformation scripts.
- `stubs/`
  Compatibility stubs used at runtime or build time.
- `tools/`
  Repository-level tool implementations that work alongside the model tool system in `src/tools`.
- `types/`
  Supplementary top-level type declarations.
- `utils/`
  A small set of root-level helper or compatibility files, separate from the main business logic.
- `vendor/`
  External source code or native-capability-related dependencies.

### `src/`

- `src/entrypoints/`
  Real program entrypoints.
- `src/screens/`
  Screen-level terminal UI, centered around the REPL.
- `src/components/`
  Ink/React components.
- `src/hooks/`
  Hooks for UI and session behavior.
- `src/state/`
  Global state and stores.
- `src/services/`
  Service layer for APIs, MCP, tool orchestration, analytics, memory, LSP, and more.
- `src/commands/`
  Built-in command implementations.
- `src/tools/`
  Built-in tool definitions.
- `src/skills/`
  Skill loading and adaptation logic.
- `src/plugins/`
  Plugin-related logic.
- `src/utils/`
  Low-level infrastructure and shared utilities. One of the largest directories in the project.
- `src/types/`
  Internal project type definitions.
- `src/bridge/`
  Remote bridge, remote control, and session bridge logic.
- `src/remote/`
  Remote session and remote-side logic.
- `src/tasks/`
  Task system.
- `src/query/`
  Query and message-structure-related logic.
- `src/server/`
  Local server and server-side support logic.
- `src/assistant/`
  Assistant-level logic such as session history.
- `src/voice/`
  Voice-related capabilities.
- `src/vim/`
  Vim-style editing and keybinding support.

## Key Files

These are the most important files to understand the project:

| File | Purpose |
| --- | --- |
| `src/entrypoints/cli.tsx` | CLI entrypoint and startup routing. |
| `src/main.tsx` | Main program entry. Registers flags, commands, and default execution behavior. |
| `src/setup.ts` | Session-level initialization and runtime setup. |
| `src/interactiveHelpers.tsx` | Helper logic for launching interactive mode. |
| `src/replLauncher.tsx` | REPL launcher that wires state and UI together. |
| `src/screens/REPL.tsx` | Main terminal UI. Handles user input, message flow, and interaction rendering. |
| `src/QueryEngine.ts` | Non-interactive and headless execution entrypoint. |
| `src/query.ts` | Core agent loop. Calls the model, consumes tool results, and advances the conversation. |
| `src/context.ts` | Builds the context that is sent to the model. |
| `src/commands.ts` | Aggregates and loads the command system, including built-ins, skills, plugins, and workflows. |
| `src/tools.ts` | Aggregates and loads the tool system, defining capabilities the model can call. |
| `src/Tool.ts` | Tool abstraction definition. |
| `src/Task.ts` | Task abstraction definition. |
| `src/tasks.ts` | Task-related aggregation entrypoint. |
| `src/history.ts` | Session and message history handling. |
| `src/dialogLaunchers.tsx` | Launch logic for dialogs and interactive prompts. |
| `src/ink.ts` | Ink-related integration entrypoint. |

## How the Service Layer Is Organized

`src/services/` is one of the most important cross-cutting layers in the project. It is roughly split into these groups:

- `src/services/api/`
  Model API access layer. Handles communication with external model endpoints.
- `src/services/tools/`
  Tool orchestration and execution. Turns model tool calls into real execution.
- `src/services/mcp/`
  MCP client and integration layer.
- `src/services/plugins/`
  Plugin service layer.
- `src/services/compact/`
  Context compaction, summarization, and message-reduction logic.
- `src/services/lsp/`
  Language Server Protocol related functionality.
- `src/services/analytics/`
  Analytics and telemetry support.
- `src/services/SessionMemory/`
  Session memory functionality.
- `src/services/settingsSync/`
  Settings synchronization.

You can think of `services` as the middle layer that brings capabilities in, organizes them, and exposes stable interfaces to the upper layers.

## What Lives in `utils/`

`src/utils/` is not a single module. It is a large collection of infrastructure and utility code. The easiest way to understand it is by topic:

- `src/utils/processUserInput/`
  User input parsing and dispatch. This is a key bridge from the UI into the agent loop.
- `src/utils/permissions/`
  Permission prompts and policy control.
- `src/utils/sandbox/`
  Sandboxing and command execution constraints.
- `src/utils/shell/`
  Shell execution wrappers.
- `src/utils/settings/`
  Configuration loading, parsing, and persistence.
- `src/utils/plugins/`
  Plugin discovery, loading, and adaptation.
- `src/utils/skills/`
  Skill loading and parsing.
- `src/utils/mcp/`
  MCP-related utility functions.
- `src/utils/git/`
  Git helpers.
- `src/utils/github/`
  GitHub-related support.
- `src/utils/messages/`
  Message transformation and handling.
- `src/utils/model/`
  Model selection, capability checks, and context compatibility logic.
- `src/utils/task/`
  Task scheduling, task state, and task-related helpers.
- `src/utils/telemetry/`
  Telemetry logic.
- `src/utils/swarm/`
  Multi-agent and swarm-related logic.
- `src/utils/todo/`
  Todo management.
- `src/utils/ultraplan/`
  Plan generation and execution decomposition logic.

## Commands, Tools, Skills, Plugins, and MCP

These are the most easily confused concepts in the repository:

- `commands`
  User-facing entry actions, usually slash commands or local commands.
- `tools`
  Model-facing callable capabilities used inside the agent loop.
- `skills`
  Loadable capability bundles, often defined through documentation or structured config, then mapped into commands or prompting behavior.
- `plugins`
  Larger-grained extension bundles that can provide commands, tools, agents, hooks, and more.
- `MCP`
  An external capability integration protocol that can expose external servers as tools, commands, and resources.

A simple way to think about the relationship:

- The user triggers `commands`
- The model calls `tools` while executing
- `skills` and `plugins` extend both
- `MCP` connects capabilities from outside the repository

## Interactive vs Non-Interactive Mode

This project has two primary runtime styles:

### Interactive Mode

Driven by `src/screens/REPL.tsx`, with emphasis on:

- Terminal chat UX
- Input box and message history display
- Tool execution visualization
- Permission confirmation dialogs
- Multi-turn session state

### Non-Interactive Mode

Driven by `src/QueryEngine.ts`, with emphasis on:

- One-shot command-line execution
- Scripted use
- Headless output
- Better fit for automation and SDK-like integrations

Both modes share the same underlying agent loop and tool system. The difference is the upper-layer runtime wrapper.

## Recommended Reading Order

If you want to read the source systematically, this order works well:

1. `src/entrypoints/cli.tsx`
2. `src/main.tsx`
3. `src/setup.ts`
4. `src/interactiveHelpers.tsx`
5. `src/replLauncher.tsx`
6. `src/screens/REPL.tsx`
7. `src/utils/processUserInput/processUserInput.ts`
8. `src/query.ts`
9. `src/commands.ts`
10. `src/tools.ts`
11. `src/services/tools/`
12. `src/services/api/`
13. `src/state/`
14. `src/utils/permissions/` and `src/utils/sandbox/`
15. `src/services/mcp/`, `src/utils/plugins/`, and `src/utils/skills/`

This order helps you build the overall mental model first, then drill down into individual subsystems.

## One-Sentence Summary

The best mental model for this repository is "an AI agent platform running in the terminal." `main/setup/REPL/query` forms the main execution path, `commands/tools/tasks` form the capability skeleton, and `services/state/utils` connect the model, tools, permissions, extensions, and UI into a working system.
