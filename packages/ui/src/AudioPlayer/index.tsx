import { Button } from '../Button/index';
import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { AudioPlayerProps } from '../types';

// The recording player. When the audio stayed on the GM's computer, it says so instead.
export function AudioPlayer(props: AudioPlayerProps) {
  if (props.local) {
    return (
      <section className={'kms-player kms-player--local'} aria-label={'Аудиозапись'}>
        <Icon name={'monitor'} size={22} strokeWidth={1.5} color={'var(--navy)'} />
        <div>
          <p className={'kms-player__title'}>
            {'Аудио хранится на ' + (props.device || 'этом компьютере')}
          </p>
          <p className={'kms-player__meta'}>
            {props.note ||
              'В пространство передан только транскрипт, поэтому прослушать запись здесь нельзя.'}
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className={'kms-player'} aria-label={'Аудиозапись ' + (props.title || '')}>
      <Button
        variant={'secondary'}
        icon={props.playing ? 'pause' : 'play'}
        iconOnly={true}
        ariaLabel={props.playing ? 'Пауза' : 'Воспроизвести'}
      />
      <div className={'kms-player__body'}>
        <p className={'kms-player__title'}>{props.title}</p>
        <div className={'kms-player__track'}>
          <input
            type={'range'}
            className={'kms-player__seek'}
            min={0}
            max={100}
            defaultValue={props.value || 0}
            aria-label={'Позиция воспроизведения'}
            aria-valuetext={props.position + ' из ' + props.duration}
          />
          <span className={'kms-player__time'}>
            {props.position}
            {' / '}
            {props.duration}
          </span>
        </div>
      </div>
    </section>
  );
}
