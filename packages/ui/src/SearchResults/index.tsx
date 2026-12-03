import { SearchResult } from '../SearchResult/index';
import { h } from '../lib/react';
import type { SearchResultsProps } from '../types';

export function SearchResults(props: SearchResultsProps) {
  return (
    <ol className={'kms-results'} aria-label={props.label || 'Результаты поиска'}>
      {(props.items || []).map(function (it, i) {
        return <li key={i}>{h(SearchResult, it)}</li>;
      })}
    </ol>
  );
}
