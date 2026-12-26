# What Is a CLI?

Source: https://lowob.com/research/what-is-a-cli/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: A CLI lets you control software by typing commands. Short history from the 1960s, a plain example, and why AI agents and MCP servers use the command line.

**A CLI (command-line interface) is a way to use software by typing text commands into a terminal instead of clicking buttons.** Each command names a program and its options, and the program prints text as its result. Because commands are plain text, they can be saved, repeated and chained into scripts. AI coding tools run on the command line, and AI apps start many local MCP servers as command-line programs.

**IN SHORT:** A CLI lets you control a program by typing commands in a text window instead of clicking around. It takes longer to learn than buttons, but it's much easier to repeat and automate, and AI agents like it for the same reason.

## Key facts

| Field | Value |
| --- | --- |
| Term | CLI (command-line interface) |
| Also called | Command line, terminal, console. The program that reads commands is the shell; these are related but different |
| Created by | No single creator. The word "shell" was introduced by Louis Pouzin in 1964 for Multics, per a secondary source ([Wikipedia, Command-line interface](https://en.wikipedia.org/wiki/Command-line_interface)) |
| First released | Typed commands date from the 1950s and 1960s. MIT's CTSS in 1961 is credited with the first command-line interpreter, though that date is not well documented ([Wikipedia](https://en.wikipedia.org/wiki/Command-line_interface)) |
| Current version | Not versioned. Each program has its own |
| Standard body | POSIX (IEEE and The Open Group) defines a standard shell and utilities. |
| Related terms | Terminal, shell, GUI, script, SDK, stdio, MCP server, agent |
| Checked | December 20, 2026 |

## What is a CLI?

The CLI is the way of using a computer where you type your commands. You write a line of text, press Enter and the program answers in text.

Here's a plain example. A developer types `git status`, presses Enter, and the program prints a list of changed files. A script can run that same command every hour and email the list, which is hard to do with a button.

If you already know this: "CLI" also names specific tools, such as the AWS CLI or the GitHub CLI, and you can tell from context which one someone means.

![You type a command; the shell starts the named program; the program does its work and prints text; you or a script use that text as input to the next step.](https://lowob.com/assets/research/visuals/what-is-a-cli-2.svg)

A command goes in as text and comes out as text

Text version of this visual

1. Trigger: You type a command: Program name, options, target.
2. Agent step: The shell finds the program: And starts it with your options.
3. Tool call: The program does the work: Reads files, calls a service.
4. Output: It prints text: Success, an error, or data.
5. Agent step: You or a script use the output: Chain it into the next command.

Notice the last step. Because the output is text, the next command or script can read it. That's the whole trick.

## What is the difference between a CLI and a GUI?

In a CLI you type text, while a GUI (graphical user interface) gives you windows, menus and buttons. The same program can offer both.

GUIs are easier to learn and explore, but commands are easier to script and repeat. If you're doing a task once, click. If you do it every Monday, a command is usually better, because you can save it and let a machine run it.

## What does a command look like?

A command is a program name plus what to act on and any switches. These five terms cover most of what you'll see:

- **Command:** the program you want to run, such as `git`.
- **Argument:** what to act on, such as a file name.
- **Flag (option):** a switch that changes behavior, often written `-v` or `--verbose`.
- **Exit code:** a number the program returns. 0 normally means success.
- **Pipe:** sends one command's output into the next, written `|`.

Copy those five lines into a team glossary if it helps. There's one rule to go with them: when an AI agent runs commands for you, read the command before approving it, and run it in a sandbox if it can delete or send anything.

## How it came about

No one invented the command line. Typed commands arrived with teletype machines and time-sharing computers in the 1950s and 1960s, when there was no mouse and no window to click on, so you controlled the machine by typing. It stuck around because text commands are fast, exact and easy to automate.

| Date | Milestone | Source |
| --- | --- | --- |
| 1961 | MIT's Compatible Time-Sharing System is credited with the first command-line interpreter. Unverified: the source page gives no citation | [Wikipedia, Command-line interface](https://en.wikipedia.org/wiki/Command-line_interface) |
| 1964 | Louis Pouzin introduces the shell concept and name in Multics | same page, citing Pouzin, "The Origin of the Shell" (secondary source) |
| 1971 | Ken Thompson writes the first Unix shell, which the page calls the V6 shell, at Bell Labs, modeled on the Multics shell | same page (secondary source) |
| 1977 | The Bourne shell replaces the V6 shell | same page (secondary source) |
| Nov 25, 2024 | MCP launches with local servers that the client starts as a subprocess and talks to over standard input and output | [MCP transports spec, tag 2024-11-05](https://github.com/modelcontextprotocol/modelcontextprotocol) |
| As of Dec 20, 2026 | The Claude Agent SDK bundles the Claude Code CLI, and other languages can run it as a subprocess | [Claude Agent SDK docs](https://code.claude.com/docs/en/agent-sdk/overview) |

The early dates come from a secondary source.

Where things stand today, developers still use the command line to install, run and automate software. For AI it's an interface for agents too. Coding agents run commands, and a local MCP server is a command-line program that speaks JSON-RPC over standard input and output.

## CLI vs terminal vs shell: what's the difference?

People mix these up, and if you're speaking loosely that's fine. Strictly, the CLI is the interface style, the terminal is the window and the shell is the program that reads your commands. A text user interface (TUI) takes up the full screen but is still text.

It's also not an API. The command line is for people and scripts typing commands. An API is for programs calling a service over a network. Many CLIs call an API underneath.

## Why do AI agents and developers like the command line?

Because it's text in and text out, an agent can follow a loop: run a command, read the output and decide the next step. It also gives the agent the same tools developers already use.

The cost is that it's powerful. A command runs with the full rights of the account that starts it, and commands can delete or send things, so approve carefully and prefer a sandbox. For tool-level detail see [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/).

## How do MCP servers use the command line?

Local MCP servers are command-line programs. In the stdio transport, the AI app starts the server as a subprocess and swaps messages with it over standard input and output. Remote MCP servers use a different route, over the web. **lowob** covers the difference in [remote vs local MCP servers](https://lowob.com/research/remote-vs-local-mcp-servers/), and the standard itself in [what is the Model Context Protocol?](https://lowob.com/research/what-is-the-model-context-protocol/)

## What lowob would do

List the command-line tools your developers run with AI agents today, then decide which commands always need a person's approval, such as anything that deletes, sends or pays. Write that list down, and run the risky ones in a sandbox. For a small team it shouldn't take long.

If you're not sure where a command belongs on that list, ask whether it changes anything and whether you could undo it. `git status` only prints a list of changed files, so an agent can run it all day without asking. A command that edits files in one project folder does change something, but in a sandbox a mistake only costs you the copy, so let it run there and look at the result. Anything that deletes real data, sends a message or spends money can't be taken back, so a person should read it every time. Sorting them this way keeps the approvals few enough that people actually read them.

## Common questions

### What does CLI stand for?

Command-line interface.

### Do I need a CLI to use AI tools?

No, most AI assistants have a graphical app. The command line matters for developers, automation and agents that run commands.

### Is the command line dangerous?

It's as powerful as the account running it. Commands can delete or send things, so approve carefully and prefer a sandbox.

### Who invented the shell?

Louis Pouzin introduced the concept and name in 1964 for Multics, according to a secondary source.

### Do MCP servers use the command line?

Local ones do, through the stdio transport. Remote MCP servers don't.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job you repeat by hand every week and check whether the tool you do it in has a CLI. If it does, save the command and see if a script can run it for you.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-cli) Starts with a free one-hour consultation.

## Sources

- [Command-line interface, Wikipedia (History section), read Dec 20, 2026](https://en.wikipedia.org/wiki/Command-line_interface)
- [Model Context Protocol specification repository, transports page at tag 2024-11-05](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [Claude Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- Related on **lowob**: [Claude Agent SDK](https://lowob.com/synapse/tools/claude-agent-sdk/), [What is an AI agent?](https://lowob.com/research/what-is-an-ai-agent/), [What is a computer-use agent?](https://lowob.com/research/what-is-a-computer-use-agent/)

Checked December 20, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a CLI?. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-a-cli/](https://lowob.com/research/what-is-a-cli/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added a simple way to decide which commands an AI agent can run without approval.
- December 23, 2026: Clarified that the 1971 shell was the first Unix shell.
- December 20, 2026: First published.
