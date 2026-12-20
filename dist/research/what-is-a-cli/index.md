# What Is a CLI?

Source: https://lowob.com/research/what-is-a-cli/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A CLI lets you control software by typing commands. Short history from the 1960s, a plain example, and why AI agents and MCP servers use the command line.

<section id="answer">

**A CLI (command-line interface) is a way to use software by typing text commands into a terminal instead of clicking buttons.** Each command names a program and its options, and the program prints text as its result. Because commands are plain text, they can be saved, repeated and chained into scripts. AI coding tools run on the command line, and AI apps start many local MCP servers as command-line programs.

</section>

**IN SHORT:** A CLI lets you control a program by typing commands in a text window instead of clicking around. It's slower to learn than buttons and much easier to repeat and automate. AI agents like it for the same reason.

## Key facts

| Field | Value |
|---|---|
| Term | CLI (command-line interface) |
| Also called | Command line, terminal, console. The program that reads commands is the shell; these are related but different |
| Created by | No single creator. The word "shell" was introduced by Louis Pouzin in 1964 for Multics, per a secondary source ([Wikipedia, Command-line interface](https://en.wikipedia.org/wiki/Command-line_interface)) |
| First released | Typed commands date from the 1950s and 1960s. MIT's CTSS in 1961 is credited with the first command-line interpreter, but that claim is uncited on the source page and not verified ([Wikipedia](https://en.wikipedia.org/wiki/Command-line_interface)) |
| Current version | Not versioned. Each program has its own |
| Standard body | POSIX (IEEE and The Open Group) defines a standard shell and utilities. Its dates were not confirmed as of December 20, 2026 |
| Related terms | Terminal, shell, GUI, script, SDK, stdio, MCP server, agent |
| Checked | December 20, 2026 |

## What is a CLI?

The CLI is the typed-command style of using a computer. You write a line of text, press Enter, and the program answers in text.

A plain example: a developer types `git status` and presses Enter. The program prints a list of changed files. A script can run the same command every hour and email the list, which is hard to do with a button.

If you already know this: "CLI" also names specific tools, such as the AWS CLI or the GitHub CLI. Context tells you which meaning is in play.

Visual: A command goes in as text and comes out as text

1. Trigger: You type a command: Program name, options, target.
2. Agent step: The shell finds the program: And starts it with your options.
3. Tool call: The program does the work: Reads files, calls a service.
4. Output: It prints text: Success, an error, or data.
5. Agent step: You or a script use the output: Chain it into the next command.
Notice the last step. Because the output is text, the next command or script can read it. That's the whole trick.

## What is the difference between a CLI and a GUI?

Typed text goes into a CLI. A GUI (graphical user interface) uses windows, menus and buttons. The same program can offer both.

GUIs are easier to learn and explore. Commands are easier to script and repeat. If you do a task once, click. If you do it every Monday, a command is usually better, because you can save it and let a machine run it.

## What does a command look like?

A command is a program name plus what to act on and any switches. Five parts cover most of what you'll see:

- **Command:** the program you want to run, such as `git`.
- **Argument:** what to act on, such as a file name.
- **Flag (option):** a switch that changes behavior, often written `-v` or `--verbose`.
- **Exit code:** a number the program returns. 0 normally means success.
- **Pipe:** sends one command's output into the next, written `|`.

Copy those five lines into a team glossary if it helps. One rule goes with them: when an AI agent runs commands for you, read the command before approving it, and run it in a sandbox if it can delete or send anything.

## How it came about

No one invented the command line. Typed commands arrived with teletype machines and time-sharing computers in the 1950s and 1960s. Early computers had no screens or mice, so typing was the only way to control them. It stayed because text commands are fast, exact and easy to automate.

| Date | Milestone | Source |
|---|---|---|
| 1961 | MIT's Compatible Time-Sharing System is credited with the first command-line interpreter. Unverified: the source page gives no citation | [Wikipedia, Command-line interface](https://en.wikipedia.org/wiki/Command-line_interface) |
| 1964 | Louis Pouzin introduces the shell concept and name in Multics | same page, citing Pouzin, "The Origin of the Shell" (secondary source) |
| 1971 | Ken Thompson writes the V6 shell at Bell Labs, modeled on the Multics shell | same page (secondary source) |
| 1977 | The Bourne shell replaces the V6 shell | same page (secondary source) |
| Nov 25, 2024 | MCP launches with local servers that the client starts as a subprocess and talks to over standard input and output | [MCP transports spec, tag 2024-11-05](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| Dec 20, 2026 | The Claude Agent SDK bundles the Claude Code CLI, and other languages can run it as a subprocess | [Claude Agent SDK docs](https://code.claude.com/docs/en/agent-sdk/overview) |

The early dates come from a secondary source, so treat them as good, not final. **lowob** hasn't read Pouzin's own account yet.

Where it stands today: the command line is still how developers install, run and automate software. For AI it's also an interface for agents. Coding agents run commands, and the MCP stdio transport is a command-line program speaking JSON-RPC over standard input and output.

## CLI vs terminal vs shell: what's the difference?

People mix these up, and loosely that's fine. Strictly, the CLI is the interface style, the terminal is the window, and the shell is the program that reads your commands. A text user interface (TUI) is full-screen but still text.

It's also not an API. The command line is for people and scripts typing commands. An API is for programs calling a service over a network. Many CLIs call an API underneath.

## Why do AI agents and developers like the command line?

Text in and text out makes a loop an agent can follow: run a command, read the output, decide the next step. It also hands the agent the same tools developers already use.

The cost is power. A command runs with the full rights of the account that starts it. Commands can delete or send things, so approve carefully and prefer a sandbox. For tool-level detail see [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/).

## How do MCP servers use the command line?

Local MCP servers are command-line programs. In the stdio transport, the AI app starts the server as a subprocess and swaps messages with it over standard input and output. Remote MCP servers use a different route, over the web. **lowob** covers the difference in [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), and the standard itself in [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## What we'd do

List the command-line tools your developers run with AI agents today. Then decide which commands always need a person's approval, such as anything that deletes, sends or pays. Write that list down, and run the risky ones in a sandbox. That's a one-hour job.

## Common questions

### What does CLI stand for?

Command-line interface.

### Do I need a CLI to use AI tools?

No. Most AI assistants have a graphical app. It matters for developers, automation, and agents that run commands.

### Is the command line dangerous?

It's as powerful as the account running it. Commands can delete or send things, so approve carefully and prefer a sandbox.

### Who invented the shell?

Louis Pouzin introduced the concept and name in 1964 for Multics, per a secondary source.

### Do MCP servers use the command line?

Local ones do, through the stdio transport. Remote MCP servers don't.

## Sources

- [Command-line interface, Wikipedia (History section), read Dec 20, 2026](https://en.wikipedia.org/wiki/Command-line_interface)
- [Model Context Protocol specification repository, transports page at tag 2024-11-05](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Related on **lowob**: [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [What is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/), [What is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Remote vs local MCP servers: which to use, with a table](https://lowob.com/research/remote-vs-local-mcp-servers/)
- [Claude Agent SDK Review (2027)](https://lowob.com/synapse/tools/claude-agent-sdk/)
- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [What Is a Computer-Use Agent?](https://lowob.com/research/what-is-a-computer-use-agent/)
- [What Is the Model Context Protocol (MCP)?](https://lowob.com/research/what-is-the-model-context-protocol/)
- [The Best Agent Tools for Browsing, Search and Sandboxes in 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
