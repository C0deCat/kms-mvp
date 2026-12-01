# QuoteBlock

QuoteBlock holds a copy of a PDF fragment (`source.kind='pdf'`, `file`, `page`) or a reference entry (`source.kind='reference'`, `service`, `title`) with a link to open the original. In the editor its source line carries the role control «Роль: нет»; choosing «Заменяет» in `RoleMenu` makes the page a house rule (ADR 0026, 0027). KMS never sets the role on paste. Readers see only the «Заменяет» badge.
