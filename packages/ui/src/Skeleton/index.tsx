import { h } from '../lib/react';
import type { SkeletonProps } from '../types';

export function Skeleton(props: SkeletonProps) {
  var lines = props.lines || 4;
  var widths = ['70%', '100%', '92%', '60%', '84%', '76%'];
  var bars = [<span key={'h'} />];
  for (var i = 0; i < lines; i++)
    bars.push(<span key={i} style={{ width: widths[i % widths.length] }} />);
  return (
    <div className={'kms-skeleton'} aria-busy={'true'}>
      <p className={'kms-vh'}>{props.label || 'Загрузка'}</p>
      <div aria-hidden={'true'} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {bars}
      </div>
    </div>
  );
}
