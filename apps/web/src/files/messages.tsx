import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useRouter } from "@tanstack/react-router";
import { z } from "zod";
import { memberMessages } from "@kms/contracts";
import { Toast } from "@kms/ui";
import { request } from "../api";
import { address } from "../scenarios";
import { useSession } from "../session";
import { materialPath } from "../workspace/home";
import { recordingPath } from "./api";

export const messagesKey = ["messages"];

/**
 * Tells the member who started a summary how it ended, on any page of KMS (ADR 0085).
 * The live region is always present, so a screen reader announces the message when it appears.
 */
export function MemberMessages() {
  const { id: member } = useSession();
  const query = useQueryClient();
  const router = useRouter();
  const path = useLocation({ select: (location) => location.pathname });
  const key = [...messagesKey, member];
  const { data } = useQuery({
    queryKey: key,
    queryFn: ({ signal }) => request("/messages", memberMessages, { signal }),
    enabled: !!member,
    refetchInterval: (entry) => (entry.state.data?.running ? 1000 : false),
    refetchOnWindowFocus: true,
  });
  const message = data?.messages[0];
  const target =
    message &&
    (message.page
      ? materialPath(message.workspace, message.page)
      : recordingPath(message.workspace, message.file));
  // The page itself already shows the result.
  const seen = !!target && decodeURI(path) === decodeURI(target);
  const arrived = message?.id;

  useEffect(() => {
    if (!arrived) return;
    void query.invalidateQueries({ queryKey: ["workspace"] });
    void query.invalidateQueries({ queryKey: ["recording"] });
  }, [arrived, query]);

  async function dismiss(id: string) {
    query.setQueryData<z.infer<typeof memberMessages>>(
      key,
      (current) =>
        current && {
          ...current,
          messages: current.messages.filter((entry) => entry.id !== id),
        },
    );
    await request("/messages/" + encodeURIComponent(id), z.undefined(), {
      method: "DELETE",
    }).catch(() => undefined);
  }
  useEffect(() => {
    if (seen && arrived) void dismiss(arrived);
  }, [seen, arrived]);

  if (!member) return null;
  return (
    <div role="status">
      {message && target && !seen && (
        <Toast
          key={message.id}
          live={false}
          tone={message.page ? undefined : "warning"}
          duration={message.page ? 10_000 : undefined}
          actionLabel={message.page ? "Открыть" : "К записи"}
          actionHref={address(target)}
          onAction={(event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey) return;
            event.preventDefault();
            void dismiss(message.id);
            router.history.push(address(target));
          }}
          onClose={() => {
            // A modal window covers the message, so it waits for the member.
            if (!document.querySelector("dialog:modal"))
              void dismiss(message.id);
          }}
        >
          {"Краткое содержание записи «" +
            message.name +
            "» " +
            (message.page
              ? "сохранено"
              : message.cause === "save"
                ? "не создано: не удалось сохранить страницу"
                : "не создано: сервис AI не ответил")}
        </Toast>
      )}
    </div>
  );
}
