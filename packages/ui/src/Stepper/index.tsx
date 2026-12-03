import { Icon } from '../Icon/index';
import { h } from '../lib/react';
import type { StepperProps } from '../types';

// Wizard steps. Done steps show a check, the current one is marked for assistive technology.
export function Stepper(props: StepperProps) {
  var current = props.current || 0;
  return (
    <nav className={'kms-stepper'} aria-label={props.label || 'Шаги'}>
      <ol>
        {(props.steps || []).map(function (s, i) {
          var st = i < current ? 'done' : i === current ? 'current' : 'todo';
          return (
            <li
              key={i}
              className={'kms-stepper__step kms-stepper__step--' + st}
              aria-current={st === 'current' ? 'step' : undefined}
            >
              <span className={'kms-stepper__mark'} aria-hidden={'true'}>
                {st === 'done' ? (
                  <Icon name={'check'} size={13} strokeWidth={2.4} />
                ) : (
                  String(i + 1)
                )}
              </span>
              <span>
                {s}
                {st === 'done' ? <span className={'kms-vh'}>{' — готово'}</span> : null}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
