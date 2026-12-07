// Builds the Notion «Markdown & CSV» export archives that the prototype's import reads
// (ADR 0070). Run with `npm run fixtures:notion`. The archives are written to
// tests/e2e/fixtures/notion/ and copied to apps/web/public/fixtures/ for manual runs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import { strToU8, zipSync } from 'fflate';

const root = fileURLToPath(new URL('../', import.meta.url));
const outputs = [
  resolve(root, 'tests/e2e/fixtures/notion'),
  resolve(root, 'apps/web/public/fixtures'),
];

let counter = 0;
/** Notion appends a 32-character hexadecimal id to every exported page and database name. */
function id() {
  counter += 1;
  return (counter * 2654435761 % 0xffffffff).toString(16).padStart(8, '0').repeat(4);
}
const enc = (path) => path.split('/').map(encodeURIComponent).join('/');

// --- Binary files -------------------------------------------------------------------------

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ -1) >>> 0;
}

function png(width, height, [r, g, b]) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([length, body, crc]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 2, 0, 0, 0], 8);
  const rows = [];
  for (let y = 0; y < height; y++) {
    const row = [0];
    for (let x = 0; x < width; x++) {
      const shade = (x + y) % 32 < 16 ? 1 : 0.85;
      row.push(Math.round(r * shade), Math.round(g * shade), Math.round(b * shade));
    }
    rows.push(Buffer.from(row));
  }
  return new Uint8Array(
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk('IHDR', header),
      chunk('IDAT', deflateSync(Buffer.concat(rows))),
      chunk('IEND', Buffer.alloc(0)),
    ]),
  );
}

/** A one-page PDF with a text layer, in Latin script so the standard font renders it. */
function pdf(lines) {
  const text = lines
    .map((line, index) => `BT /F1 14 Tf 72 ${720 - index * 22} Td (${line}) Tj ET`)
    .join('\n');
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${text.length} >>\nstream\n${text}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let body = '%PDF-1.4\n';
  const offsets = [];
  objects.forEach((object, index) => {
    offsets.push(body.length);
    body += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xref = body.length;
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  body += offsets.map((offset) => String(offset).padStart(10, '0') + ' 00000 n \n').join('');
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return strToU8(body);
}

// --- Archive model ------------------------------------------------------------------------

function archive() {
  const files = {};
  const schema = { databases: [] };
  return {
    files,
    schema,
    page(path, title, lines = []) {
      const name = `${title} ${id()}`;
      const full = path ? `${path}/${name}` : name;
      files[full + '.md'] = strToU8([`# ${title}`, '', ...lines].join('\n') + '\n');
      return { dir: full, md: full + '.md', title };
    },
    attach(page, name, bytes) {
      files[`${page.dir}/${name}`] = bytes;
      return `![${name}](${enc(page.dir.split('/').pop() + '/' + name)})`;
    },
    link(from, to) {
      const fromDir = from.md.split('/').slice(0, -1);
      const target = to.md.split('/');
      let shared = 0;
      while (shared < fromDir.length && fromDir[shared] === target[shared]) shared++;
      const path = [...fromDir.slice(shared).map(() => '..'), ...target.slice(shared)].join('/');
      return `[${to.title}](${enc(path)})`;
    },
    database(title, fields, rows, extra = {}) {
      const name = `${title} ${id()}`;
      const csv = (value) => (/[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value);
      files[name + '.csv'] = strToU8(
        '﻿' +
          [fields.map((field) => csv(field.name)), ...rows.map((row) => row.map((cell) => csv(cell)))]
            .map((line) => line.join(','))
            .join('\n') +
          '\n',
      );
      const records = new Map();
      for (const row of rows) {
        const file = `${row[0]} ${id()}.md`;
        records.set(row[0], file);
        files[`${name}/${file}`] = strToU8(`# ${row[0]}\n\n${row[0]} — запись базы «${title}».\n`);
      }
      schema.databases.push({ file: name + '.csv', title, properties: fields, ...extra });
      return { dir: name, title, records };
    },
    relation(database, titles) {
      return titles
        .map((title) => `${title} (${enc(`../${database.dir}/${database.records.get(title)}`)})`)
        .join(', ');
    },
    zip() {
      files['notion-schema.json'] = strToU8(JSON.stringify(schema, null, 2) + '\n');
      return zipSync(files, { level: 6 });
    },
  };
}

// --- Вейрмут.zip: the archive the import boards show ---------------------------------------

function weirmouth() {
  const a = archive();
  const world = a.page('', 'Мир Вейрмута', ['Портовый город у устья Соли.']);
  const lower = a.page(world.dir, 'Нижний город', ['Кварталы под стеной, где живут рыбаки.']);
  const crossing = a.page(world.dir, 'Северная переправа');
  a.files[crossing.md] = strToU8(
    [
      '# Северная переправа',
      '',
      'Паромная переправа через Соль, единственный путь на север.',
      '',
      a.attach(crossing, 'Карта переправы.png', png(240, 160, [86, 120, 168])),
      '',
      `Ниже по течению — ${a.link(crossing, lower)}.`,
    ].join('\n') + '\n',
  );
  a.page(world.dir, 'Соляные ворота', ['Ворота, через которые идут соляные обозы.']);
  a.page(world.dir, 'Гильдии и ордена', ['Кто держит власть в городе.']);
  const rules = a.page('', 'Правила', ['Книги и выдержки, которыми пользуется стол.']);
  const ruleFiles = [
    ['Домашние правила.pdf', ['House rules', 'Short rest on the road lasts half an hour.']],
    ['Справочник мастера.pdf', ['Game master reference', 'Travel pace, weather and encounters.']],
    ['Таблицы встреч.pdf', ['Encounter tables', 'Roll 1d20 for the northern road.']],
  ].map(([name, lines]) => a.attach(rules, name, pdf(lines)));
  a.files[rules.md] = strToU8(['# Правила', '', 'Книги и выдержки, которыми пользуется стол.', '', ...ruleFiles].join('\n') + '\n');
  a.page(rules.dir, 'Домашние правила', ['Короткий отдых в пути длится полчаса.']);
  const maps = a.page('', 'Карты');
  const mapFiles = [
    ['Карта Нижнего города.png', [120, 96, 72]],
    ['Карта архива.png', [72, 110, 96]],
  ].map(([name, color]) => a.attach(maps, name, png(240, 160, color)));
  a.files[maps.md] = strToU8(['# Карты', '', ...mapFiles].join('\n') + '\n');
  const chronicle = a.page('', 'Хроника кампании', ['Что происходило за столом.']);
  a.page(chronicle.dir, 'Пролог', ['Отряд прибывает в Вейрмут на пароме.']);
  const players = a.page('', 'Персонажи игроков', ['Анкеты персонажей.']);
  a.page(players.dir, 'Заметки мастера', ['Связи персонажей с городом.']);

  const factionNames = [
    'Орден Пепла',
    'Соляная гильдия',
    'Хранители архива',
    'Речные контрабандисты',
    'Дом Вейров',
    'Стража ворот',
  ];
  const factions = a.database('Фракции', [{ name: 'Название', type: 'title' }], factionNames.map((name) => [name]));
  const first = ['Мара', 'Гарен', 'Иона', 'Астрид', 'Тиль', 'Орен', 'Вера', 'Сава', 'Лис', 'Нора', 'Эрик', 'Дана'];
  const last = ['Вест', 'Кроу', 'Соль', 'Брод'];
  const statuses = ['Союзник', 'Нейтральное', 'Враждебное'];
  const npcNames = last.flatMap((surname) => first.map((name) => `${name} ${surname}`));
  const npcRows = npcNames.map((name, index) => [
    name,
    a.relation(factions, [factionNames[index % factionNames.length]]),
    statuses[index % statuses.length],
    String((index * 7) % 10),
  ]);
  const npc = a.database(
    'NPC',
    [
      { name: 'Имя', type: 'title' },
      { name: 'Фракция', type: 'relation', database: 'Фракции' },
      { name: 'Статус', type: 'select' },
      { name: 'Влияние', type: 'formula' },
    ],
    npcRows,
    { views: [{ name: 'Все', layout: 'table' }, { name: 'По фракциям', layout: 'board' }] },
  );
  const sessionRows = Array.from({ length: 14 }, (_, index) => {
    const date = new Date(Date.UTC(2026, 7, 31 + index * 7));
    return [
      `Сессия ${index + 1}`,
      date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }),
      a.relation(npc, [npcNames[index], npcNames[index + 12]]),
    ];
  });
  a.database(
    'Сессии',
    [
      { name: 'Название', type: 'title' },
      { name: 'Дата', type: 'date' },
      { name: 'NPC', type: 'relation', database: 'NPC' },
      { name: 'Новая сессия', type: 'button' },
    ],
    sessionRows,
  );
  return a.zip();
}

// --- Все типы.zip: every supported property type, and the unsupported ones -----------------

function allTypes() {
  const a = archive();
  a.page('', 'Справка', ['Архив для проверки типов свойств.']);
  const places = a.database('Места', [{ name: 'Название', type: 'title' }], [['Порт'], ['Рынок']]);
  a.database(
    'Все типы',
    [
      { name: 'Название', type: 'title' },
      { name: 'Описание', type: 'rich_text' },
      { name: 'Уровень', type: 'number' },
      { name: 'Отношение', type: 'select' },
      { name: 'Метки', type: 'multi_select' },
      { name: 'Встреча', type: 'date' },
      { name: 'Готово', type: 'checkbox' },
      { name: 'Источник', type: 'url' },
      { name: 'Вложения', type: 'files' },
      { name: 'Место', type: 'relation', database: 'Места' },
      { name: 'Число мест', type: 'rollup' },
      { name: 'Ответственный', type: 'people' },
      { name: 'Создано', type: 'created_time' },
      { name: 'Изменено', type: 'last_edited_time' },
      { name: 'Этап', type: 'status' },
      { name: 'Сила', type: 'formula' },
      { name: 'Открыть', type: 'button' },
    ],
    [
      ['Первая', 'Текст записи', '3', 'Союзник', 'город, тайна', 'November 30, 2026', 'Yes', 'https://example.com/a', 'план.png', a.relation(places, ['Порт']), '1', 'Вика', 'November 1, 2026 10:00 AM', 'November 2, 2026 11:30 AM', 'В работе', '6', ''],
      ['Вторая', 'Ещё текст', '5', 'Враждебное', 'тайна', 'December 7, 2026', 'No', 'https://example.com/b', '', a.relation(places, ['Порт', 'Рынок']), '2', 'Борис Ким', 'November 3, 2026 9:15 AM', 'November 4, 2026 8:00 PM', 'Готово', '10', ''],
    ],
    {
      views: [
        { name: 'Таблица', layout: 'table' },
        { name: 'Галерея', layout: 'gallery' },
        { name: 'Календарь', layout: 'calendar' },
      ],
    },
  );
  return a.zip();
}

const outputsByName = {
  'Вейрмут.zip': weirmouth(),
  'Все типы.zip': allTypes(),
  // Not a ZIP at all: the reader reports a damaged archive.
  'Повреждённый.zip': strToU8('PK\u0003\u0004 not really a zip archive'),
  // A ZIP that is not a Notion export.
  'Фото.zip': zipSync({ 'IMG_0001.jpg': png(16, 16, [200, 200, 200]), 'readme.txt': strToU8('photos') }),
};
for (const dir of outputs) {
  mkdirSync(dir, { recursive: true });
  for (const [name, bytes] of Object.entries(outputsByName)) writeFileSync(resolve(dir, name), bytes);
}
console.log('Notion fixtures:', Object.keys(outputsByName).join(', '));
