import { Icon } from '../Icon/index';
import { cx, h } from '../lib/react';
import type { FileStateProps } from '../types';

// ---- File library (screen 5) ----

// Text recognition (OCR) for documents and images, transcription for audio. Never color alone: each state has an icon and words.
export var FILE_STATES = {
  done: { icon: 'check', tone: 'success', text: 'Текст распознан' },
  textLayer: { icon: 'text', tone: 'neutral', text: 'Есть текстовый слой' },
  progress: { icon: 'refresh', tone: 'info', text: 'Распознаётся' },
  queued: { icon: 'clock', tone: 'neutral', text: 'В очереди' },
  error: { icon: 'warning', tone: 'danger', text: 'Не распознано' },
  none: { icon: null, tone: 'muted', text: 'Без текста' },
  transcribed: { icon: 'check', tone: 'success', text: 'Транскрипт готов' },
  transcribing: { icon: 'refresh', tone: 'info', text: 'Распознаётся' },
  waiting: { icon: 'clock', tone: 'neutral', text: 'Ждёт помощник' },
  notStarted: { icon: 'audio', tone: 'neutral', text: 'Не обработана' },
  audioError: { icon: 'warning', tone: 'danger', text: 'Ошибка распознавания' },
};

export function FileState(props: FileStateProps) {
  var s = FILE_STATES[props.state] || FILE_STATES.none;
  var text = props.text || s.text;
  if (
    props.progress !== undefined &&
    (props.state === 'progress' || props.state === 'transcribing')
  )
    text += ' · ' + props.progress + '%';
  if (s.tone === 'muted') return <span className={'kms-table__muted'}>{text}</span>;
  return (
    <span className={cx('kms-filestate', 'kms-select', 'kms-select--' + s.tone)}>
      {s.icon ? <Icon name={s.icon} size={13} strokeWidth={2} /> : null}
      {text}
    </span>
  );
}
