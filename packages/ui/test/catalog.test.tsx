// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { Dialog, Field, SearchField } from '../src';

afterEach(cleanup);

test('Field preserves the artboard default and supports a controlled value and ref', () => {
  const ref = createRef<HTMLInputElement>();
  const onChange = vi.fn();
  render(<Field label="Название" value="Исходное" ref={ref} />);
  expect(ref.current?.value).toBe('Исходное');

  fireEvent.change(ref.current!, { target: { value: 'Черновик' } });
  expect(ref.current?.value).toBe('Черновик');

  cleanup();
  const controlled = render(
    <Field controlled label="Название" value="Черновик" ref={ref} onChange={onChange} />,
  );
  controlled.rerender(
    <Field controlled label="Название" value="Готово" ref={ref} onChange={onChange} />,
  );
  expect(ref.current?.value).toBe('Готово');
  fireEvent.change(ref.current!, { target: { value: 'Правка' } });
  expect(onChange).toHaveBeenCalledOnce();
});

test('SearchField submits the current query and exposes the search input', () => {
  const ref = createRef<HTMLInputElement>();
  const onSubmit = vi.fn();
  render(<SearchField defaultValue="Архив" onSubmit={onSubmit} ref={ref} />);
  expect(ref.current).toBe(screen.getByRole('searchbox'));
  fireEvent.change(ref.current!, { target: { value: 'Соляные ворота' } });
  fireEvent.submit(screen.getByRole('search'));
  expect(onSubmit).toHaveBeenCalledWith('Соляные ворота');
});

test('Dialog supports an explicit open state and requests dismissal by button or Escape', () => {
  const onOpenChange = vi.fn();
  const { rerender } = render(<Dialog title="Доступ" open={false} onOpenChange={onOpenChange} />);
  expect(screen.queryByRole('dialog')).toBeNull();

  rerender(<Dialog title="Доступ" open onOpenChange={onOpenChange} />);
  fireEvent.click(screen.getByRole('button', { name: 'Закрыть' }));
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(onOpenChange.mock.calls).toEqual([[false], [false]]);
});
