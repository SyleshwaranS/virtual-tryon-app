export type CategoryId =
  | 'tshirts'
  | 'shirts'
  | 'dresses'
  | 'jackets'
  | 'traditional';

export type CategoryFilter = CategoryId | 'all';

export interface Category {
  id: CategoryFilter;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  /** Background color of the placeholder image */
  color: string;
  /** Darker tone used for the placeholder accents */
  accent: string;
  /** Emoji used as the placeholder garment icon */
  emoji: string;
}

export type ScreenName =
  | 'home'
  | 'photoSource'
  | 'confirm'
  | 'loading'
  | 'result';