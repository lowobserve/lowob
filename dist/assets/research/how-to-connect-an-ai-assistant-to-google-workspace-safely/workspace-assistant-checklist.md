# Connecting an AI assistant to Google Workspace: a 12-point starting checklist

Source: https://lowob.com/research/how-to-connect-an-ai-assistant-to-google-workspace-safely/
Publisher: lowob (https://lowob.com/). By Chris Wells. Google documentation first read December 14, 2026, rechecked December 23, 2026.

A starting point for a company's own Workspace administrator or security lead. Not legal or security advice. Google's admin and developer pages govern where they differ from this list.

For the reader's own administrator to adapt. Each line names the Google setting it relies on.

**Before connecting**

- [ ] 1. List who will use the assistant and which of the nine servers each person needs. Most roles need Gmail, Calendar and Drive.
- [ ] 2. Confirm the assistant uses Google's MCP servers. Google names Claude.ai and Claude Desktop, its own Antigravity, and other hosts that support Streamable HTTP and OAuth 2.0.
- [ ] 3. Decide the setting for unconfigured third-party apps. The default allows any.
- [ ] 4. Set the assistant's app to Specific Google data and list read-only scopes only.

**When connecting**

- [ ] 5. In the Google Cloud project, create the OAuth client with the option Google labels *Use this client for an AI-powered agent*.
- [ ] 6. Choose Internal for the consent screen where the account allows it.
- [ ] 7. Leave external collaboration, internal collaboration and external data access on *Require user approval*. Internal data access ships as *Allow*, which means an agent can read files, messages and events that colleagues have shared without asking the user, so decide whether you're comfortable with that or switch it to *Require user approval*.
- [ ] 8. Set agent attribution under AI and agents, Agent access controls, View settings, External agent access, so the record shows when an agent acted.

**After connecting**

- [ ] 9. Run three read tasks with known answers and one write task on a test document. Confirm the prompt appears.
- [ ] 10. Open the security investigation tool and find the OAuth log events and the agent's entries in the audit log.
- [ ] 11. Add one write scope at a time, and repeat the test after each.
- [ ] 12. Put a date in the calendar 90 days out, when saved approvals expire, to review which apps appear under Accessed apps.

Default user review settings for external agents, per Google Workspace Help (last updated December 18, 2026): external collaboration, internal collaboration and external data access require user approval; internal data access is allowed.
