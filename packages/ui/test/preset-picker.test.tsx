// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { PresetPicker } from '../src';

afterEach(cleanup);

const own = { value: 'own', title: 'Свои инструкции' };
const presets = (count: number) => [
  own,
  ...Array.from({ length: count }, (_, i) => ({
    value: 'p' + i,
    title: 'Пресет ' + i,
    description: i === 3 ? 'Для игроков' : 'Обычный',
    group: i % 2 ? 'Модуль' : 'KMS',
  })),
];

test('PresetPicker selects by keyboard in the displayed order and returns focus', async () => {
  const onChange = vi.fn();
  render(<PresetPicker label="Пресет" options={presets(3)} value="own" onChange={onChange} />);
  const trigger = screen.getByRole('button', { name: 'Пресет Свои инструкции' });
  fireEvent.click(trigger);
  const list = screen.getByRole('listbox');
  await waitFor(() => expect(document.activeElement).toBe(list));
  expect(screen.queryByRole('combobox')).toBeNull();
  // The groups reorder the options: p0 and p2 are KMS, p1 is the module.
  fireEvent.keyDown(list, { key: 'ArrowDown' });
  fireEvent.keyDown(list, { key: 'ArrowDown' });
  fireEvent.keyDown(list, { key: 'Enter' });
  expect(onChange).toHaveBeenCalledWith('p2');
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(document.activeElement).toBe(trigger);

  fireEvent.click(trigger);
  fireEvent.mouseDown(document.body);
  expect(screen.queryByRole('listbox')).toBeNull();
});

test('PresetPicker searches descriptions, keeps the pinned option and closes on Escape', () => {
  const onChange = vi.fn();
  render(<PresetPicker label="Пресет" options={presets(9)} value="p0" onChange={onChange} />);
  const trigger = screen.getByRole('button');
  fireEvent.click(trigger);
  const search = screen.getByRole('combobox');
  fireEvent.change(search, { target: { value: 'игроков' } });
  expect(screen.getAllByRole('option').map((o) => o.id.split('-').pop())).toEqual(['own', 'p3']);
  fireEvent.keyDown(search, { key: 'Enter' });
  expect(onChange).toHaveBeenCalledWith('p3');

  fireEvent.click(trigger);
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'нет такого' } });
  expect(screen.getByRole('status').textContent).toBe('Готовых пресетов не найдено');
  expect(screen.getAllByRole('option')).toHaveLength(1);
  fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Escape' });
  expect(screen.queryByRole('listbox')).toBeNull();
  expect(document.activeElement).toBe(trigger);
});

test('PresetPicker opens a sheet elsewhere and lists the options in it', () => {
  const onOpen = vi.fn();
  const onChange = vi.fn();
  render(<PresetPicker label="Пресет" options={presets(3)} value="p0" onOpen={onOpen} />);
  fireEvent.click(screen.getByRole('button'));
  expect(onOpen).toHaveBeenCalledOnce();
  expect(screen.queryByRole('listbox')).toBeNull();

  cleanup();
  render(<PresetPicker layout="sheet" label="Пресет" options={presets(3)} onChange={onChange} />);
  expect(screen.queryByRole('button')).toBeNull();
  fireEvent.click(screen.getByRole('option', { name: /Пресет 1/ }));
  expect(onChange).toHaveBeenCalledWith('p1');
  expect(screen.getByRole('listbox', { name: 'Пресет' })).toBeTruthy();
});
