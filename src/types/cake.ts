export type CakeSize = 'P' | 'M' | 'G';
export type TierCircumference = 12 | 15 | 20 | 25 | 30;
export type CakeFlavor = 'vanilla' | 'chocolate' | 'redVelvet';
export type Filling = 'ninho' | 'brigadeiro' | 'strawberry';
export type FrostingColor = 'cream' | 'white' | 'pink' | 'hotPink' | 'blue' | 'yellow' | 'orange' | 'red' | 'green' | 'black' | 'chocolate' | 'lavender';
export type Decoration = 'sprinkles' | 'topStrawberries' | 'flowers';
export type TopperType = 'simple' | 'custom';
export type CakeThemeId = string;
export type DecorationFinish = 'powder' | 'glitter';
export type SavoryType = 'coxinha' | 'risole' | 'empada' | 'elisabeth';

export type SavoryDistribution = Record<SavoryType, number>;

export interface CakeOrder {
  size: CakeSize;
  tiers: number;
  tierCircumferences: TierCircumference[];
  flavor: CakeFlavor;
  fillings: Filling[];
  frostingColor: FrostingColor;
  tierFrostingColors: FrostingColor[];
  decorations: Decoration[];
  themeId: CakeThemeId;
  topperType: TopperType;
  topperMessage: string;
  cupcakeQuantity: number;
  savoryCenterQuantity: number;
  savoryDistribution: SavoryDistribution;
  decorationFinish: DecorationFinish;
  totalPrice: number;
}

export interface SelectOption<TValue extends string> {
  value: TValue;
  label: string;
  description?: string;
  price?: number;
  color?: string;
  assetUrl?: string;
}
