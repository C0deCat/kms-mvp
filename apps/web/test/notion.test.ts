import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NotionArchiveError, parseCsv, plural, readNotionArchive } from '../src/import/notion';

const fixture = (name: string) =>
  new Uint8Array(readFileSync(new URL('../../../tests/e2e/fixtures/notion/' + name, import.meta.url)));

describe('Notion archive', () => {
  it('S02-B5 reads the boards’ archive with its counts, nesting, links and attachments', () => {
    const archive = readNotionArchive(fixture('Вейрмут.zip'));
    expect(archive.pages).toHaveLength(12);
    expect(archive.files).toHaveLength(6);
    expect(archive.databases.map((db) => [db.title, db.records.length])).toEqual([
      ['NPC', 48],
      ['Сессии', 14],
      ['Фракции', 6],
    ]);
    const crossing = archive.pages.find((page) => page.title === 'Северная переправа')!;
    const world = archive.pages.find((page) => page.title === 'Мир Вейрмута')!;
    expect(crossing.parent).toBe(world.key);
    expect(crossing.blocks).toContainEqual(
      expect.objectContaining({ kind: 'attachment', text: 'Карта переправы.png' }),
    );
    const lower = archive.pages.find((page) => page.title === 'Нижний город')!;
    expect(crossing.blocks).toContainEqual({ kind: 'link', text: 'Нижний город', target: lower.key });
    const npc = archive.databases[0];
    expect(npc.fields.map((field) => [field.name, field.type])).toEqual([
      ['Имя', 'title'],
      ['Фракция', 'relation'],
      ['Статус', 'select'],
    ]);
    expect(npc.fields[1].target).toBe(archive.databases[2].key);
    expect(npc.records[0].values['Фракция']).toBe('Орден Пепла');
    expect(archive.skipped).toEqual([
      { item: 'NPC › Влияние', reason: 'Вычисляемое поле «Формула»: значения не переносятся' },
      { item: 'NPC › По фракциям', reason: 'Представление «Доска»: записи перенесутся, вид — нет' },
      { item: 'Сессии › Новая сессия', reason: 'Кнопка Notion: в KMS нет кнопок' },
    ]);
  });

  it('S02-B10 maps every supported property type and skips the unsupported ones', () => {
    const archive = readNotionArchive(fixture('Все типы.zip'));
    const all = archive.databases.find((db) => db.title === 'Все типы')!;
    expect(Object.fromEntries(all.fields.map((field) => [field.name, field.type]))).toEqual({
      Название: 'title',
      Описание: 'text',
      Уровень: 'number',
      Отношение: 'select',
      Метки: 'multi',
      Встреча: 'date',
      Готово: 'checkbox',
      Источник: 'url',
      Вложения: 'files',
      Место: 'relation',
      'Число мест': 'rollup',
      Ответственный: 'person',
      Создано: 'created',
      Изменено: 'edited',
    });
    expect(all.records[1].values).toMatchObject({
      Встреча: '2026-12-07',
      Готово: 'Нет',
      Место: 'Порт, Рынок',
      Метки: 'тайна',
    });
    expect(archive.skipped.map((item) => item.item)).toEqual([
      'Все типы › Этап',
      'Все типы › Сила',
      'Все типы › Открыть',
      'Все типы › Галерея',
      'Все типы › Календарь',
    ]);
  });

  it('S02-B3 rejects a damaged archive and an archive that is not a Notion export', () => {
    expect(() => readNotionArchive(fixture('Повреждённый.zip'))).toThrow(
      new NotionArchiveError('damaged'),
    );
    expect(() => readNotionArchive(fixture('Фото.zip'))).toThrow(new NotionArchiveError('not-notion'));
  });

  it('reads quoted CSV cells and agrees Russian counts in number', () => {
    expect(parseCsv('﻿a,"b, ""c"""\n1,2\n')).toEqual([
      ['a', 'b, "c"'],
      ['1', '2'],
    ]);
    const forms: [string, string, string] = ['объект', 'объекта', 'объектов'];
    expect([1, 2, 5, 11, 21, 22].map((count) => plural(count, forms))).toEqual([
      '1 объект',
      '2 объекта',
      '5 объектов',
      '11 объектов',
      '21 объект',
      '22 объекта',
    ]);
  });
});
