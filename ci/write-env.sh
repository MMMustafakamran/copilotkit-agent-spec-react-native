#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the runtime and the Agent Spec agents will fail"
umask 077
# Agent Spec agents (OpenAiCompatibleConfig -> api.openai.com), read with uv run --env-file .env
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > backend/.env
# The runtimes (doc: export OPENAI_API_KEY=... in the terminal running npx tsx server.ts)
printf 'OPENAI_API_KEY=%s\n' "${OPENAI_API_KEY:-}" > MyCopilotApp/.env
