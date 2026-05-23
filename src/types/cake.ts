export type CakeSize = 'P' | 'M' | 'G';
export type TierCircumference = 12 | 15 | 20 | 25 | 30;
export type CakeFlavor = 'vanilla' | 'chocolate' | 'redVelvet';
export type Filling =
  | 'ninho'
  | 'brigadeiro'
  | 'strawberry'
  | 'doceLeite'
  | 'beijinho'
  | 'oreo'
  | 'lemon'
  | 'pineapple'
  | 'peanut'
  | 'coconutPlum'
  | 'ninhoStrawberry'
  | 'other';
export type FrostingColor = 'cream' | 'white' | 'pink' | 'hotPink' | 'blue' | 'yellow' | 'orange' | 'red' | 'green' | 'black' | 'chocolate' | 'lavender';
export type Decoration = 'sprinkles' | 'topStrawberries' | 'flowers';
export type TopperType = 'simple' | 'custom';
export type CakeThemeId = string;
export type PowderColor = 'white' | 'pink' | 'gold' | 'silver' | 'blue' | 'green';
export type SweetType = 'brigadeiro' | 'beijinho' | 'bemCasado' | 'other';
export type SavoryType =
  | 'empada'
  | 'elisabete'
  | 'pastelForno'
  | 'pastelzinhoDoce'
  | 'coxinha'
  | 'risole'
  | 'bolinhaQueijoPresunto'
  | 'pastelFrito'
  | 'empanada'
  | 'empadaDoce'
  | 'queijadinha'
  | 'kibe'
  | 'boliviano';

export type SweetDistribution = Record<SweetType, number>;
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
  customFilling: string;
  wantsCupcakes: boolean;
  cupcakeQuantity: number;
  wantsSweets: boolean;
  sweetCenterQuantity: number;
  sweetDistribution: SweetDistribution;
  customSweetName: string;
  customSweetQuantity: number;
  wantsSavories: boolean;
  savoryCenterQuantity: number;
  savoryDistribution: SavoryDistribution;
  powderColor: PowderColor;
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
