export type SortValue =
  | 'default'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc';

export interface SortOption {
  label: string;
  value: SortValue;
}
