# Practical Work 2: Architecture Draft

A summary of the architecture report for the TTRPG knowledge management system. The report is a draft written before design and code, and the user treats it as open to discussion. The original is a PDF kept by the author. Decisions about it are in [ADR 0010](../decisions/0010-external-reference-lookup.md) and [ADR 0011](../decisions/0011-triage-architecture-draft-stories.md).

## Scope

The report merges the 30 first-release stories from the product design with the functional requirements FR-01 to FR-11 from practical work 1. It adds seven stories for those requirements and two stories about access to AI APIs. P1 stories cover workspace access, core content, search, and recaps. P2 stories complement them or have a manual workaround. Both priorities are in the MVP.

| Requirement | Stories | Content |
| --- | --- | --- |
| FR-01 Campaigns and members | US-01, US-19, US-46 | Creation, invitations, campaign settings, and access revocation. |
| FR-02 Entity cards | US-04, US-05, US-15, US-43 | Cards with a type, description, and tags. One object appears in every view. Players edit granted cards. |
| FR-03 Search and filters | US-06, US-09 to US-13, US-20, US-27, US-45, US-49 | Text search with filters, OCR, semantic and cross-language search, source navigation, and house rule precedence. Results and suggestions respect permissions. |
| FR-04 Relations and graph | US-05, US-47, US-49 | Named relations and a graph view that hides restricted nodes. |
| FR-05 Random tables | US-48, US-49 | Weighted rows linked to cards. An empty table produces no draw and an explanation. |
| FR-06 Dice rolls | US-21 | NdM with an integer modifier and a log of author, time, expression, and result. Invalid expressions are rejected. |
| FR-07 Canvases | US-17, US-18, US-49 | Layout and links are saved. Access to a canvas and to its materials is checked separately. |
| FR-08 Publishing and secrets | US-18 to US-20, US-43, US-44, US-49 | Visibility applies in every view, including search and AI output. Block permissions and personal notes. |
| FR-09 External references | US-10, US-13, US-14, US-45, US-50 | Imported reference entries read inside KMS. Rejected by [ADR 0010](../decisions/0010-external-reference-lookup.md). |
| FR-10 Open SRD import | US-51 | Prepared SRD sets with source, edition, and license. Rejected by [ADR 0010](../decisions/0010-external-reference-lookup.md). |
| FR-11 Export | US-49, US-52 | A portable set that keeps IDs and relations, plus a group set without restricted content. |

US-53 and US-54 add the user's own AI API key and AI access through a KMS subscription.

## Architecture

- **Containers.** A TypeScript web client, a Python FastAPI application API, a Python background worker, PostgreSQL with pgvector and Vault, a private S3-compatible file store on the KMS server, and a desktop helper that runs Whisper on the GM's computer.
- **Sign-in.** Google through Supabase Auth. The API validates the token and reads campaign permissions from the database. KMS makes every access decision.
- **Search.** PostgreSQL full-text search plus pgvector similarity. One embedding model version per index, and a model change rebuilds the index. Text search keeps working when the AI API fails.
- **Recording processing.** In local mode the audio stays on the GM's computer, and the helper sends the transcript and status with a short-lived job code issued by the API. In server mode the worker sends the uploaded audio to an external transcription API. An external API then drafts the recap. The draft is a job result until the GM saves it, and campaign cards are updated manually.
- **AI access.** Either the user's own key, stored in Vault and readable only by server roles, or a KMS key checked against a subscription and limit. The payment provider is not chosen.
- **Notion import.** A Markdown and CSV export archive with a mapping check before writing.
- **Later.** AI-suggested links, personal cloud storage, and automatic fetching from reference services.
