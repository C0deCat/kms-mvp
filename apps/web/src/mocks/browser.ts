import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';
import { serviceMode, servicePath } from '../service';

/** In service mode the search routes reach the search service instead of these mocks (ADR 0074). */
const active = serviceMode
  ? handlers.filter((handler) => !('path' in handler.info && servicePath(String(handler.info.path))))
  : handlers;

export const worker = setupWorker(...active);
