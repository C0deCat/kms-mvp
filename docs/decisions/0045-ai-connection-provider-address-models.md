# 0045. AI connection: provider, address and a model per task

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

[US-53](../product/user-stories.md#us-53) and [ADR 0008](0008-settings-window.md) put the user's own AI access in the account settings. Screen 12 showed it as one «Ключ API» field. The user's review compared it with products that accept your own key. JetBrains AI Assistant, Holistics, Open WebUI and ABP Studio ask for a provider, an endpoint address and a key, then which model to use. KMS uses AI for three different jobs: speech recognition, recaps and search by meaning. A provider may lack a model for one of them.

## Decision

- «Доступ к AI» in Аккаунт is one connection with these parts:
  - Провайдер: OpenAI, Anthropic, Google or «Совместимый с OpenAI».
  - Адрес API: filled in and read-only for the three named providers, and editable for a compatible one such as OpenRouter or a server on the local network.
  - Ключ API: masked once it is saved. A compatible address on the local network may have no key.
- «Проверить подключение» checks the address and key before anything is saved. Failures say whether the key was rejected or the address did not answer, keep what was typed, and suggest the likely fix.
- Once the connection is saved, three rows choose a model for each task: Распознавание речи, Тексты и краткое содержание, Поиск по смыслу. Each lists the provider's models, and «Ввести вручную» takes a model ID. A task with no suitable model says so and names what still works. Other screens treat that task as unavailable, as they do without AI access.
- The connection belongs to the account, so every member edits their own. Messages elsewhere point to «Настройки › Аккаунт › Доступ к AI».

## Alternatives

- Only an OpenAI-compatible address. Rejected because Anthropic and Google keys would need a proxy.
- Several named connections. Rejected as too heavy for the MVP.
- One model for every task. Rejected because no single model covers recognition, text and search by meaning.

## Consequences

`ApiKeyField` gives way to `AiConnection`. The screen 12 account boards, the member's account board and the degraded-state copy on screens 7, 10 and 11 follow this decision.
