# Security policy

This repository holds agent skills (Markdown, small scripts and eval fixtures). It runs no service and stores no user data.

## Reporting a vulnerability

- Use GitHub private vulnerability reporting (Security tab, "Report a vulnerability") when it is available.
- Otherwise open an issue that states the affected file and the impact, without exploit details or secrets.
- A leaked secret in the history: report the commit, not the secret value.

## Scope

- A skill or script that instructs an agent to do something unsafe (destructive command, secret exposure, bypassing a guard).
- A script in `scripts/` or under `skills/*/references/` with an injection or path problem.

Out of scope: findings in third-party tools a skill merely mentions.
