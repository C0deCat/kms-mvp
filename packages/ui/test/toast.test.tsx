// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Toast } from '../src';

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

test('Toast closes after its duration, but not while hovered or focused', () => {
  const onClose = vi.fn();
  render(
    <Toast duration={10_000} onClose={onClose} actionLabel="Открыть" actionHref="#">
      Сохранено
    </Toast>,
  );
  const message = screen.getByRole('status');
  expect(document.activeElement).toBe(document.body);
  fireEvent.mouseEnter(message.parentElement!);
  wait(20_000);
  const link = screen.getByRole('link', { name: 'Открыть' });
  act(() => link.focus());
  fireEvent.mouseLeave(message.parentElement!);
  wait(20_000);
  expect(onClose).not.toHaveBeenCalled();
  act(() => link.blur());
  wait(9_999);
  expect(onClose).not.toHaveBeenCalled();
  wait(1);
  expect(onClose).toHaveBeenCalledOnce();
});

test('Toast without a duration stays until it is closed', () => {
  const onClose = vi.fn();
  render(
    <Toast tone="warning" onClose={onClose}>
      Не удалось
    </Toast>,
  );
  wait(60_000);
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Закрыть сообщение' }));
  expect(onClose).toHaveBeenCalledOnce();
});
