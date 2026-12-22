# Text rates in USD per million tokens

Short text requests only. DeepSeek lists two direct models. Both use peak rates. Figures exclude free allowances, tools, taxes, storage and provider contracts.

Cache writes use the 30 minute OpenAI or five minute Anthropic column. For implicit caching the scenario charges list input on misses. Read rates only apply to eligible cached tokens. The prefix size and 90% hit rate are assumptions. Validate reuse, storage and TTL before forecasting.

Batch prices below use provider tables or half the listed rate per the linked batch documentation. They assume the job is eligible and can tolerate asynchronous completion. A 24-hour window is not a guarantee. Unconfirmed discounts are excluded. Meterline is fictional. The 20% commitment comes from the assignment, page 3.

## OpenAI · GPT-6.3 Astra

- Input $8 / output $40 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Prompt caching write $10 / read $0.4 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Batch input $4 / output $20 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23

## OpenAI · GPT-6.2 Sol

- Input $2 / output $10 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Prompt caching write $2.5 / read $0.1 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Batch input $1 / output $5 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23

## OpenAI · GPT-6.1 Terra

- Input $1 / output $5 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Prompt caching write $1.25 / read $0.05 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Batch input $0.5 / output $2.5 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23

## OpenAI · GPT-6 Luna

- Input $0.1 / output $0.5 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Prompt caching write $0.125 / read $0.01 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23
- Batch input $0.05 / output $0.25 per 1M tokens — https://developers.openai.com/api/docs/pricing/ — checked 2026-12-23

## Anthropic · Claude Fable 5.2

- Input $8 / output $40 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Prompt caching write $10 / read $0.2 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Batch input $4 / output $20 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23

## Anthropic · Claude Sonnet 5.6

- Input $2 / output $10 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Prompt caching write $2.5 / read $0.1 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Batch input $1 / output $5 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23

## Anthropic · Claude Haiku 5.5

- Input $0.1 / output $0.5 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Prompt caching write $0.125 / read $0.01 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23
- Batch input $0.05 / output $0.25 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-23

## Google · Gemini Carbon

- Input $4 / output $20 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Prompt caching read $0.2 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Batch input $2 / output $10 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23

## Google · Gemini Neon

- Input $3 / output $15 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Prompt caching read $0.15 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Batch input $1.5 / output $7.5 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23

## Google · Gemini Hydrogen

- Input $1.5 / output $7.5 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Prompt caching read $0.075 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23
- Batch input $0.75 / output $3.75 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-23

## Mistral · Large 4

- Input $0.7 / output $2.1 per 1M tokens — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-23
- Prompt caching read $0.07 per 1M tokens — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-23
- Batch input $0.35 / output $1.05 per 1M tokens — https://docs.mistral.ai/capabilities/batch — https://docs.mistral.ai/models/mistral-large-4-0 — checked 2026-12-23

## Mistral · Small 4

- Input $0.15 / output $0.6 per 1M tokens — https://docs.mistral.ai/models/mistral-small-4-0-26-03 — checked 2026-12-23
- Batch input $0.075 / output $0.3 per 1M tokens — https://docs.mistral.ai/capabilities/batch — https://docs.mistral.ai/models/mistral-small-4-0-26-03 — checked 2026-12-23

## Mistral · Ministral 3B

- Input $0.1 / output $0.1 per 1M tokens — https://docs.mistral.ai/models/ministral-3-3b-25-12 — checked 2026-12-23
- Batch input $0.05 / output $0.05 per 1M tokens — https://docs.mistral.ai/capabilities/batch — https://docs.mistral.ai/models/ministral-3-3b-25-12 — checked 2026-12-23

## DeepSeek · V4 Pro (peak)

- Input $1.32 / output $3.96 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-23
- Prompt caching read $0.044 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-23

## DeepSeek · Flash (peak)

- Input $0.3 / output $1.2 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-23
- Prompt caching read $0.006 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-23

## Groq · GPT OSS 120B

- Input $0.33 / output $0.71 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-23
- Batch input $0.165 / output $0.355 per 1M tokens — https://console.groq.com/docs/batch — https://console.groq.com/docs/models — checked 2026-12-23

## Groq · Qwen3.8 27B (preview)

- Input $0.8 / output $4 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-23

## Groq · GPT OSS 20B

- Input $0.17 / output $0.36 per 1M tokens — https://console.groq.com/docs/models — checked 2026-12-23
- Batch input $0.085 / output $0.18 per 1M tokens — https://console.groq.com/docs/batch — https://console.groq.com/docs/models — checked 2026-12-23
