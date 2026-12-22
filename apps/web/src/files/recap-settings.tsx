import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";
import {
  libraryItem,
  type LibraryItem,
  type RecapSettings,
  type Workspace,
} from "@kms/contracts";
import {
  Button,
  EmptyState,
  Field,
  Notice,
  PageHeader,
  PresetPicker,
  StatusLine,
} from "@kms/ui";
import { getAccount, request } from "../api";
import { address } from "../scenarios";
import { useOpenSettings } from "../settings/location";
import { materialPath } from "../workspace/home";
import { libraryPath, recordingPath } from "./api";
import { useLibrary } from "./create-recording";
import { messagesKey } from "./messages";
import { recapLeft, useRecording } from "./recording";
import "./styles.css";

type Preset = {
  value: RecapSettings["preset"];
  title: string;
  description: string;
  group?: string;
  module?: boolean;
  text: string;
};
const own: Preset = {
  value: "own",
  title: "Свои инструкции",
  description: "Ваш текст, только на этот запуск.",
  text: "",
};
const core: Preset = {
  value: "core",
  title: "Краткое содержание",
  description: "Темы, решения и открытые вопросы.",
  group: "KMS",
  text: "Перечисли главные темы, принятые решения и открытые вопросы. Пиши коротко и нейтрально.",
};
/** The presets that the TTRPG module adds (ADR 0085). */
const ttrpg: Preset[] = [
  {
    value: "gm",
    title: "Рекап мастера",
    description: "Подробно, с тайнами и списком обновлений.",
    group: "Модуль НРИ",
    module: true,
    text: `Составь подробный рекап для мастера: что произошло по сценам, какие решения принял отряд, какие тайны и планы НПС прозвучали.
В конце добавь раздел «Обновите вручную»: заголовки со ссылками на страницы НПС, локаций и зацепок и что в них изменить.`,
  },
  {
    value: "player",
    title: "Рекап игрока",
    description: "Коротко и без секретов мастера.",
    group: "Модуль НРИ",
    module: true,
    text: `Составь короткий рекап для игроков: что произошло, кого встретил отряд, что решили делать дальше.
Не упоминай планы мастера, скрытые мотивы НПС и то, чего персонажи не знают.`,
  },
];

/** «Сессия 14 · аудиозапись» and «Сессия 14.m4a» both give «Сессия 14». */
const subject = (name: string) =>
  name.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/\s*·\s*аудиозапись$/i, "");

/** The member's own text, the preset it started from, and the preset that names the page. */
type Own = { text: string; base?: string; named: Preset };

export function RecapSettingsScreen({
  workspace,
  id,
  repeat,
}: {
  workspace: Workspace;
  id: string;
  repeat?: boolean;
}) {
  const recording = useRecording(workspace.id, id);
  const library = useLibrary(workspace.id);
  const openSettings = useOpenSettings();
  const file = recording.data;
  useEffect(() => () => recapLeft(id), [id]);
  if (recording.isError && !file) return <EmptyState title="Файл недоступен" />;
  if (!file || !library.data) return <p role="status">Открываем настройки…</p>;
  const back = address(recordingPath(workspace.id, id));
  const blocked = !file.transcript?.length
    ? "Краткое содержание недоступно: у записи нет транскрипта"
    : file.recap?.state === "running"
      ? "Краткое содержание этой записи уже готовится"
      : undefined;
  const ai = library.data.summaryAi ?? library.data.ai;
  return (
    <section className="file-recording file-recap-settings">
      <PageHeader
        title="Краткое содержание"
        menu={false}
        access={false}
        breadcrumbs={[
          {
            text: "Все файлы",
            href: address(materialPath(workspace.id, "files")),
          },
          ...(file.folder
            ? [
                {
                  text: "Аудиозаписи",
                  href: address(materialPath(workspace.id, file.folder)),
                },
              ]
            : []),
          { text: file.name, href: back },
          { text: "Краткое содержание" },
        ]}
        meta={["По исправленному транскрипту", "обычно до минуты"]}
      />
      {blocked ? (
        <Notice title={blocked}>
          <Button href={back}>К записи</Button>
        </Notice>
      ) : (
        <>
          {!ai && (
            <Notice
              icon="key"
              title="Краткое содержание недоступно: нет доступа к AI"
            >
              <Button
                variant="secondary"
                hasPopup="dialog"
                onClick={() => openSettings("ai")}
              >
                Настроить доступ к AI
              </Button>
            </Notice>
          )}
          <SettingsForm
            workspace={workspace}
            file={file}
            pages={library.data.pages.filter((page) => page.editable)}
            ai={ai}
            back={back}
            restored={repeat ? file.recap?.settings : undefined}
          />
        </>
      )}
    </section>
  );
}

function SettingsForm({
  workspace,
  file,
  pages,
  ai,
  back,
  restored,
}: {
  workspace: Workspace;
  file: LibraryItem;
  pages: LibraryItem["pages"];
  ai: boolean;
  back: string;
  restored?: RecapSettings;
}) {
  const router = useRouter();
  const query = useQueryClient();
  const form = useRef<HTMLFormElement>(null);
  const module = workspace.template === "ttrpg";
  const presets = [own, core, ...(module ? ttrpg : [])];
  const find = (value: string) =>
    presets.find((preset) => preset.value === value) ?? core;
  const first = find(
    restored?.preset ??
      (module ? (workspace.role === "owner" ? "gm" : "player") : "core"),
  );
  const [preset, setPreset] = useState(first);
  const [ownText, setOwnText] = useState<Own>({
    text: first === own ? (restored?.instructions ?? "") : "",
    named: core,
  });
  const [named, setNamed] = useState(first === own ? core : first);
  const [replaced, setReplaced] = useState<{ own: Own; by: string }>();
  const [title, setTitle] = useState(restored?.title);
  const [parent, setParent] = useState(restored?.parent);
  const [access, setAccess] = useState<RecapSettings["access"]>(
    restored?.access ?? "private",
  );
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");

  const source = file.pages.find((page) => page.editable && !page.recap);
  const target = parent ?? source?.id ?? "";
  const instructions = preset === own ? ownText.text : preset.text;
  const taken = new Set(workspace.materials.map((entry) => entry.title));
  const suggested = named.title + " · " + subject(file.name);
  let free = suggested;
  for (let number = 2; taken.has(free); number += 1)
    free = suggested + " " + number;
  const pageTitle = title ?? free;
  const errors = submitted
    ? {
        instructions: instructions.trim()
          ? undefined
          : "Введите инструкции или выберите готовый пресет.",
        title: pageTitle.trim() ? undefined : "Введите название страницы.",
        parent: pages.some((page) => page.id === target)
          ? undefined
          : "Выберите страницу, под которой сохранить краткое содержание.",
      }
    : {};

  function choose(value: string) {
    const next = find(value);
    if (next === preset) return;
    if (next === own) {
      setReplaced(undefined);
      setNamed(ownText.named);
    } else {
      if (preset === own && ownText.text.trim())
        setReplaced({ own: ownText, by: next.title });
      else if (replaced) setReplaced({ ...replaced, by: next.title });
      setNamed(next);
    }
    setPreset(next);
  }
  function write(text: string) {
    if (preset === own) return setOwnText({ ...ownText, text });
    setOwnText({ text, base: preset.title, named });
    setPreset(own);
  }
  function restore() {
    if (!replaced) return;
    setOwnText(replaced.own);
    setNamed(replaced.own.named);
    setPreset(own);
    setReplaced(undefined);
    requestAnimationFrame(() =>
      form.current?.querySelector("textarea")?.focus(),
    );
  }
  async function start() {
    if (busy || !ai) return;
    setSubmitted(true);
    setFailed("");
    if (
      !instructions.trim() ||
      !pageTitle.trim() ||
      !pages.some((page) => page.id === target)
    ) {
      requestAnimationFrame(() =>
        form.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      );
      return;
    }
    setBusy(true);
    try {
      const settings: RecapSettings = {
        preset: preset.value,
        instructions,
        title: pageTitle,
        parent: target,
        access,
      };
      const next = await request(
        libraryPath(workspace.id) + "/" + encodeURIComponent(file.id),
        libraryItem,
        { method: "PUT", body: { action: "summarize", settings } },
      );
      query.setQueryData(
        ["recording", getAccount(), workspace.id, file.id],
        next,
      );
      void query.invalidateQueries({ queryKey: messagesKey });
      router.history.push(back);
    } catch {
      setFailed(
        "Не удалось запустить создание страницы. Настройки сохранены, повторите.",
      );
      setBusy(false);
    }
  }

  return (
    <form
      ref={form}
      className="file-recap-form"
      aria-label="Настройки краткого содержания"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void start();
      }}
    >
      <PresetPicker
        label="Пресет инструкций"
        options={presets}
        value={preset.value}
        onChange={choose}
      />
      {replaced && (
        <StatusLine undoLabel="Вернуть мой текст" onUndo={restore}>
          Ваши правки заменены инструкциями «{replaced.by}».
        </StatusLine>
      )}
      <Field
        kind="textarea"
        rows={5}
        label="Инструкции"
        controlled
        value={instructions}
        error={errors.instructions}
        hint={
          preset !== own
            ? "Если изменить текст, выбор переключится на «Свои инструкции». Сам пресет не изменится."
            : ownText.base
              ? "За основу взят «" +
                ownText.base +
                "». Сам пресет не изменился."
              : "Опишите, что включить, для кого текст и насколько он подробный."
        }
        onChange={(event) => write(event.target.value)}
      />
      <section className="file-recap-page" aria-labelledby="recap-page">
        <h2 id="recap-page">Новая страница</h2>
        <Field
          label="Название"
          controlled
          value={pageTitle}
          error={errors.title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <div className="file-recap-place">
          <Field
            kind="select"
            label="Сохранить под страницей"
            controlled
            value={target}
            error={errors.parent}
            hint={
              !pages.length
                ? "В пространстве пока нет страницы, которую вы можете изменять. Сначала создайте её."
                : source
                  ? "Предложена страница, которая ссылается на эту запись."
                  : file.pages.some((page) => !page.recap)
                    ? undefined
                    : "На эту запись пока не ссылается ни одна страница."
            }
            options={[
              ...(target ? [] : [{ value: "", label: "Выберите страницу" }]),
              ...pages.map((page) => ({ value: page.id, label: page.title })),
            ]}
            onChange={(event) => setParent(event.target.value)}
          />
          <Field
            kind="select"
            label="Кто может читать"
            controlled
            value={access}
            hint="Запись и транскрипт сохранят свой доступ."
            options={[
              { value: "private", label: "Только вы" },
              { value: "read", label: "Участники · могут читать" },
            ]}
            onChange={(event) =>
              setAccess(event.target.value === "read" ? "read" : "private")
            }
          />
        </div>
        <div role="status">
          {access === "read" && (
            <Notice
              icon="eye"
              title="Участники увидят текст раньше, чем вы его проверите"
              description="AI может включить в него то, что вы не хотели показывать. Чтобы сначала проверить текст, выберите «Только вы» и откройте доступ на готовой странице."
            />
          )}
        </div>
      </section>
      {failed && <p role="alert">{failed}</p>}
      <div className="kms-actions">
        <Button
          type="submit"
          unavailable={!ai || busy}
          hint={
            ai
              ? undefined
              : "Подключите доступ к AI, чтобы подготовить краткое содержание."
          }
        >
          Создать страницу
        </Button>
        <Button variant="secondary" onClick={() => router.history.push(back)}>
          Отмена
        </Button>
      </div>
    </form>
  );
}
